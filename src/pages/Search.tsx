import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { Link, useSearchParams } from 'react-router-dom';
import type { IProduct } from '../interface/product';
const API_URL = 'http://localhost:3000';

const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const { data: allProducts, isLoading } = useQuery<IProduct[]>({
        queryKey: ['products'],
        queryFn: async () => {
            const { data } = await axios.get(`${API_URL}/products`);
            return data;
        },
    });

    const filteredProducts = allProducts?.filter(
        (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
    ) || [];


    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-4">
                Kết quả tìm kiếm: "{query}"
            </h1>
            <p className="text-gray-500 mb-8">Tìm thấy {filteredProducts.length} sản phẩm</p>

            {isLoading ? (
                <div className="text-center py-20">Đang tải...</div>
            ) : filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl text-gray-500 mb-4">Không tìm thấy sản phẩm nào.</p>
                    <Link to="/" className="text-black underline">Quay lại trang chủ</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <Link key={product.id} to={`/detail/${product.id}`} className="group">
                            <div className="aspect-square bg-[#F0EEED] rounded-3xl overflow-hidden mb-4">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                                />
                            </div>
                            <h3 className="font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
                            <p className="text-2xl font-bold">{product.price.toLocaleString('vi-VN')}đ</p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Search
