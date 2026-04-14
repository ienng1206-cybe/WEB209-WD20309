import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import type { IProduct } from '../interface/product';
import type { ICategory } from '../interface/category';

const API_URL = 'http://localhost:3000';
const Category = () => {
  const { id } = useParams<{ id: string }>();
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000000]);

  const { data: category } = useQuery<ICategory>({
    queryKey: ['category', id],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/categories/${id}`)
      return data
    },
    enabled: !!id,
  });
  const { data: categories } = useQuery<ICategory[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/categories`);
      return data;
    },
  });
  const { data: products, isLoading } = useQuery<IProduct[]>({
    queryKey: ['productsByCategory', id],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/products?categoryId=${id}`);
      return data;
    },
    enabled: !!id,
  });

  let filteredProducts = products || [];

  filteredProducts = filteredProducts.filter(
    (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name-asc') {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-xl">Đang tải sản phẩm...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 text-black">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-gray-400 text-sm mb-8">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <span className="text-black font-medium">{category?.name || 'Category'}</span>
      </nav>

      <div className="flex gap-8">
        {/* Sidebar - Filters */}
        <aside className="w-72 hidden md:block border border-black/10 rounded-3xl p-6 h-fit">
          <div className="flex justify-between items-center pb-4 border-b">
            <h2 className="text-xl font-bold">Filters</h2>
          </div>

          {/* Categories */}
          <div className="py-4 border-b">
            <h3 className="font-bold mb-3">Categories</h3>
            <div className="space-y-2 text-gray-500">
              {categories?.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  className={`block hover:text-black transition-colors ${Number(id) === cat.id ? 'text-black font-bold' : ''
                    }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="py-6 border-b">
            <h3 className="font-bold mb-4">Price</h3>
            <div className="flex gap-4">
              <input
                type="number"
                placeholder="Min"
                className="w-1/2 border rounded-lg px-3 py-2"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              />
              <input
                type="number"
                placeholder="Max"
                className="w-1/2 border rounded-lg px-3 py-2"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              />
            </div>
          </div>

          <button
            className="w-full bg-black text-white py-3 rounded-full font-bold mt-6 hover:bg-gray-800"
            onClick={() => setPriceRange([0, 100000000])}
          >
            Reset Filters
          </button>
        </aside>

        {/* Main Product Section */}
        <main className="flex-1">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-6 gap-4">
            <h1 className="text-3xl font-bold">{category?.name || 'Products'}</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-sm">
                Showing {filteredProducts.length} products
              </span>
              <select
                className="border rounded-full px-4 py-2 text-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p className="text-xl">Không có sản phẩm nào trong danh mục này.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} to={`/detail/${product.id}`} className="group">
                  <div className="aspect-square bg-[#F0EEED] rounded-3xl overflow-hidden mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-2xl font-bold">{product.price.toLocaleString('vi-VN')}đ</p>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Category;