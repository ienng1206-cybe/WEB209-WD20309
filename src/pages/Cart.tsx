import { message } from 'antd';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  };
  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    const newCart = [...cartItems];
    newCart[index].quantity = newQuantity;
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };
  const removeItem = (index: number) => {
    const newCart = cartItems.filter((_, i) => i !== index);
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    message.success('Đã xóa sản phẩm khỏi giỏ hàng');
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.2; // 20% discount
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Giỏ hàng trống</h1>
        <p className="text-gray-500 mb-8">Chưa có sản phẩm nào trong giỏ hàng của bạn.</p>
        <Link to="/" className="bg-black text-white px-8 py-3 rounded-full inline-block hover:bg-gray-800">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 text-black">
      <nav className="flex items-center gap-2 text-gray-400 text-sm mb-6">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>&gt;</span>
        <span className="text-black font-medium">Cart</span>
      </nav>

      <h1 className="text-4xl font-black mb-8 uppercase italic tracking-tighter">YOUR CART</h1>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Left: Cart Items List */}
        <div className="flex-grow border border-black/10 rounded-[20px] px-6">
          {cartItems.map((item, index) => (
            <div key={index} className="flex py-6 gap-4 border-b border-black/10 last:border-0">
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F0EEED] rounded-xl flex-shrink-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
              <div className="flex flex-col justify-between flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg sm:text-xl">{item.name}</h3>
                    <p className="text-sm text-black/60">Size: <span className="text-black/50">{item.size}</span></p>
                    <p className="text-sm text-black/60">Color: <span className="text-black/50">{item.color}</span></p>
                  </div>
                  <button
                    className="text-red-500 hover:text-red-600 transition-colors"
                    onClick={() => removeItem(index)}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 6h-3.5l-1-1h-5l-1 1H5v2h14V6zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9H6v10z" />
                    </svg>
                  </button>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-bold">{item.price.toLocaleString('vi-VN')}đ</span>
                  <div className="flex items-center bg-[#F0F0F0] rounded-full px-4 py-2 gap-5">
                    <button
                      className="text-xl font-medium hover:text-gray-500"
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="font-medium">{item.quantity}</span>
                    <button
                      className="text-xl font-medium hover:text-gray-500"
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="lg:w-[450px] border border-black/10 rounded-[20px] p-6 h-fit bg-white">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-black/60 text-lg">Subtotal</span>
              <span className="font-bold text-lg">{subtotal.toLocaleString('vi-VN')}đ</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-black/60 text-lg">Discount (-20%)</span>
              <span className="font-bold text-lg text-red-500">-{discount.toLocaleString('vi-VN')}đ</span>
            </div>
            <div className="flex justify-between items-center border-b border-black/10 pb-4">
              <span className="text-black/60 text-lg">Delivery Fee</span>
              <span className="font-bold text-lg">{deliveryFee.toLocaleString('vi-VN')}đ</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-xl">Total</span>
              <span className="font-bold text-2xl">{total.toLocaleString('vi-VN')}đ</span>
            </div>
          </div>

          <button
            className="w-full bg-black text-white py-4 rounded-full font-medium flex items-center justify-center gap-3 hover:bg-gray-800 transition-all active:scale-95 shadow-lg"
            onClick={() => {
              message.success('Chức năng thanh toán đang được phát triển!');
            }}
          >
            Go to Checkout
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;