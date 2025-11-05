'use client';

import { CartItem as CartItemType, Product } from '@/types';
import { removeFromCartAction, updateCartQuantityAction } from '@/lib/actions';
import { useState, useEffect } from 'react';
import { getProductById } from '@/lib/api';

interface CartItemProps {
  item: CartItemType;
  onRemove?: () => void; // Callback to refresh cart
  onUpdate?: () => void; // Callback to refresh cart
}

export default function CartItem({ item, onRemove, onUpdate }: CartItemProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  // Generate category icon and color based on product name and category
  const getProductInfo = (product: Product | null) => {
    if (!product) return { icon: '🛍️', color: 'bg-gradient-to-br from-gray-400 to-gray-600' };
    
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

  useEffect(() => {
    async function fetchProduct() {
      const productData = await getProductById(item.productId);
      setProduct(productData);
    }
    fetchProduct();
  }, [item.productId]);

  const handleRemove = async () => {
    if (!item.id) return;
    
    setIsLoading(true);
    try {
      const success = await removeFromCartAction(item.id);
      if (success) {
        // Call parent callback to refresh cart
        onRemove?.();
      } else {
        alert('Failed to remove item from cart. Please try again.');
      }
    } catch (error) {
      console.error('Error removing item from cart:', error);
      alert('An error occurred while removing the item. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = async (newQuantity: number) => {
    if (!item.id || newQuantity < 1) return;
    
    setIsLoading(true);
    try {
      const success = await updateCartQuantityAction(item.id, newQuantity);
      if (success) {
        // Call parent callback to refresh cart
        onUpdate?.();
      } else {
        alert('Failed to update quantity. Please try again.');
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('An error occurred while updating quantity. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!product) {
    return (
      <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading product...</span>
      </div>
    );
  }

  const totalPrice = item.quantity * item.price;

  return (
    <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border">
      {/* Product Image with Gradient */}
      <div className={`w-20 h-20 rounded-lg flex items-center justify-center flex-shrink-0 ${getProductInfo(product).color}`}>
        <div className="text-white text-center">
          <div className="text-2xl">
            {getProductInfo(product).icon}
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="text-lg font-bold text-blue-600">₹{item.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={isLoading || item.quantity <= 1}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          -
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          disabled={isLoading}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          +
        </button>
      </div>

      {/* Total Price */}
      <div className="text-right">
        <p className="text-lg font-bold text-gray-900">₹{totalPrice}</p>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        disabled={isLoading}
        className="text-red-500 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed p-2"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}
