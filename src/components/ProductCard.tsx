'use client';

import { Product } from '@/types';
import { addToCartAction } from '@/lib/actions';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Generate category icon and color based on product name and category
  const getProductInfo = (product: Product) => {
    const name = product.name.toLowerCase();
    
    // Specific product mapping first
    if (name.includes('t-shirt') || name.includes('tshirt')) {
      return { icon: '👕', color: 'bg-gradient-to-br from-blue-400 to-blue-600' };
    }
    if (name.includes('sneakers') || name.includes('running')) {
      return { icon: '👟', color: 'bg-gradient-to-br from-green-400 to-green-600' };
    }
    if (name.includes('headphones') || name.includes('earphones')) {
      return { icon: '🎧', color: 'bg-gradient-to-br from-purple-400 to-purple-600' };
    }
    if (name.includes('jeans') || name.includes('denim')) {
      return { icon: '👖', color: 'bg-gradient-to-br from-indigo-400 to-indigo-600' };
    }
    if (name.includes('smartphone') || name.includes('phone')) {
      return { icon: '📱', color: 'bg-gradient-to-br from-red-400 to-red-600' };
    }
    if (name.includes('boots') || name.includes('leather')) {
      return { icon: '🥾', color: 'bg-gradient-to-br from-yellow-600 to-yellow-800' };
    }
    if (name.includes('backpack') || name.includes('bag')) {
      return { icon: '🎒', color: 'bg-gradient-to-br from-teal-400 to-teal-600' };
    }
    if (name.includes('watch')) {
      return { icon: '⌚', color: 'bg-gradient-to-br from-pink-400 to-pink-600' };
    }
    if (name.includes('hoodie') || name.includes('sweatshirt')) {
      return { icon: '🧥', color: 'bg-gradient-to-br from-gray-500 to-gray-700' };
    }
    if (name.includes('laptop') || name.includes('computer')) {
      return { icon: '💻', color: 'bg-gradient-to-br from-blue-600 to-blue-800' };
    }
    
    // Fallback to category
    switch (product.category) {
      case 'Clothing':
        return { icon: '👕', color: 'bg-gradient-to-br from-blue-400 to-blue-600' };
      case 'Footwear':
        return { icon: '👟', color: 'bg-gradient-to-br from-green-400 to-green-600' };
      case 'Electronics':
        return { icon: '📱', color: 'bg-gradient-to-br from-purple-400 to-purple-600' };
      case 'Accessories':
        return { icon: '🎒', color: 'bg-gradient-to-br from-teal-400 to-teal-600' };
      default:
        return { icon: '🛍️', color: 'bg-gradient-to-br from-gray-400 to-gray-600' };
    }
  };

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      const success = await addToCartAction(product.id);
      if (!success) {
        alert('Failed to add product to cart. Please make sure the JSON server is running.');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('An error occurred while adding to cart. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className={`aspect-w-1 aspect-h-1 w-full h-48 flex items-center justify-center ${getProductInfo(product).color}`}>
        {/* Colorful gradient background with product info */}
        <div className="text-white text-center p-4">
          <div className="text-3xl mb-2">
            {getProductInfo(product).icon}
          </div>
          <p className="text-sm font-medium opacity-90">{product.name}</p>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {product.category}
          </span>
          <div className="flex items-center">
            <span className="text-yellow-400">★</span>
            <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-blue-600">₹{product.price}</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={isLoading}
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Adding...
              </div>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
