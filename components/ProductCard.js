'use client';
import { useContext } from 'react';
import { CartContext } from './CartContext';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full flex flex-col">
      
      {/* الصورة مع Overlay ملون */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay جريء */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* السعر في أعلى اليمين */}
        <div className="absolute top-4 right-4 bg-white text-red-600 font-bold text-xl px-4 py-1.5 rounded-2xl shadow-md">
          {product.price} ج
        </div>
      </div>

      {/* المحتوى */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-lg leading-tight mb-3 text-gray-800 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
          {product.description || "منتج عالي الجودة من أهرام هايبر"}
        </p>

        {/* زر الإضافة الجريء */}
        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="mt-auto w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <span>🛒</span>
          أضف للسلة
        </button>
      </div>

      {/* شريط ملون في الأسفل */}
      <div className="h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500" />
    </div>
  );
}