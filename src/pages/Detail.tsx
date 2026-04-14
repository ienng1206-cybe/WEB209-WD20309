import axios from 'axios';
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { IProduct } from '../interface/product';
import { useQuery } from '@tanstack/react-query';
import { message } from 'antd';

const API_URL = 'http://localhost:3000';

const Detail = () => {

  const { id } = useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('Large');
  const [selectedColor, setSelectedColor] = useState<string>('#4F4631');
  const [quantity, setQuantity] = useState<number>(1);
  const [imgError, setImgError] = useState<boolean>(false);

  const { data: product, isLoading, error } = useQuery<IProduct>({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/products/${id}`);
      console.log('Product loaded:', data);
      return data;
    },
    enabled: !!id,
  });
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '/images/placeholder.png';
    if (imagePath.startsWith('./')) {
      return imagePath.replace('./', '/');
    }
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    if (imagePath.startsWith('/')) {
      return imagePath;
    }
    return `/images/${imagePath}`;
  };
  const mainImage = product?.image ? getImageUrl(product.image) : '/images/placeholder.png';
  const displayImage = selectedImage || mainImage;

  // Generate thumbnails from product images array, or use main image if not available
  const thumbnails = product?.images && product.images.length > 0
    ? product.images.map(img => getImageUrl(img))
    : [mainImage];

  const { data: relatedProducts } = useQuery<IProduct[]>({
    queryKey: ['relatedProducts', product?.categoryId],
    queryFn: async () => {
      if (!product?.categoryId) return [];
      const { data } = await axios.get(`${API_URL}/products?categoryId=${product.categoryId}`);
      return data.filter((p: IProduct) => p.id !== product.id).slice(0, 4);
    },
    enabled: !!product?.categoryId,
  });

  const colors = ['#4F4631', '#314F4A', '#31344F'];
  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];


  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const existingItem = cart.find(
      (item: any) => item.id === product?.id && item.size === selectedSize && item.color === selectedColor
    );


    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product?.id,
        name: product?.name,
        price: product?.price,
        image: mainImage,
        size: selectedSize,
        color: selectedColor,
        quantity: quantity,
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    message.success('Đã thêm sản phẩm vào giỏ hàng!');
  };
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-xl">Đang tải sản phẩm...</div>
      </div>
    );
  }
  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-xl text-red-500 mb-4">Không tìm thấy sản phẩm!</div>
        <Link to="/" className="text-black underline">Quay lại trang chủ</Link>
      </div>
    );
  }


  return (
    <div className="max-w-7xl mx-auto px-4 py-6 text-black">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-gray-500 text-sm mb-8">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <Link to={`/category/${product.categoryId}`} className="hover:text-black">Shop</Link>
        <span>&gt;</span>
        <span className="text-black">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
        {/* Left: Product Images */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 w-full md:w-1/4">
            {thumbnails.map((thumb, idx) => (
              <div
                key={idx}
                className={`border-2 rounded-2xl overflow-hidden cursor-pointer aspect-square transition-all ${displayImage === thumb ? 'border-black' : 'border-transparent'
                  }`}
                onClick={() => setSelectedImage(thumb)}
              >
                <img
                  src={thumb}
                  alt={`thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover bg-[#F0EEED]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/placeholder.png';
                  }}
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="w-full md:w-3/4 bg-[#F0EEED] rounded-2xl overflow-hidden flex items-center justify-center min-h-[400px]">
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-auto object-contain mix-blend-multiply"
              onError={(e) => {
                console.error('Image load error:', displayImage);
                (e.target as HTMLImageElement).src = '/images/placeholder.png';
              }}
            />
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">
          <h1 className="text-4xl font-black mb-3 uppercase tracking-tighter">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex text-yellow-400 text-xl">★★★★★</div>
            <span className="text-gray-500 text-sm">5.0/5</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-3xl font-bold">{product.price.toLocaleString('vi-VN')}đ</span>
          </div>
          <p className="text-gray-500 leading-relaxed mb-6 border-b pb-6">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mb-6 border-b pb-6">
            <h3 className="text-gray-500 mb-3">Select Colors</h3>
            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${selectedColor === color ? 'ring-2 ring-offset-2 ring-black' : ''
                    }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                >
                  {selectedColor === color && <span className="text-white text-xs">✓</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8 border-b pb-6">
            <h3 className="text-gray-500 mb-3">Choose Size</h3>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`px-6 py-2.5 rounded-full transition-all ${selectedSize === size
                    ? 'bg-black text-white'
                    : 'bg-[#F0F0F0] text-gray-500 hover:bg-black hover:text-white'
                    }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex gap-4">
            <div className="flex items-center bg-[#F0F0F0] rounded-full px-6 py-3 gap-6">
              <button
                className="text-2xl font-bold hover:text-gray-500"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className="font-bold min-w-[30px] text-center">{quantity}</span>
              <button
                className="text-2xl font-bold hover:text-gray-500"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <button
              className="flex-grow bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all active:scale-95 py-3"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* You Might Also Like Section */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mb-20">
          <h2 className="text-4xl font-black mb-12 text-center">YOU MIGHT ALSO LIKE</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <Link key={item.id} to={`/detail/${item.id}`} className="group">
                <div className="bg-[#F0EEED] rounded-3xl overflow-hidden aspect-square mb-4">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/placeholder.png';
                    }}
                  />
                </div>
                <h3 className="font-bold text-lg mb-1 line-clamp-1">{item.name}</h3>
                <div className="font-bold text-xl">{item.price.toLocaleString('vi-VN')}đ</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;