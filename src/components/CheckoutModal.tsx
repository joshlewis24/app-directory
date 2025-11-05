'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { clearCartAction } from '@/lib/actions';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderSummary: {
    totalItems: number;
    subtotal: number;
    tax: number;
    total: number;
  };
}

export default function CheckoutModal({ isOpen, onClose, orderSummary }: CheckoutModalProps) {
  const router = useRouter();
  const [isClearing, setIsClearing] = useState(false);

  if (!isOpen) return null;

  const handleOkClick = async () => {
    setIsClearing(true);
    try {
      // Clear the cart
      await clearCartAction();
      onClose();
      router.push('/');
    } catch (error) {
      console.error('Error clearing cart:', error);
      // Still navigate even if cart clearing fails
      onClose();
      router.push('/');
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 modal-backdrop flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-in fade-in duration-300">
        {/* Header */}
        <div className="bg-green-600 text-white p-6 rounded-t-lg text-center">
          <div className="text-4xl mb-2">🎉</div>
          <h2 className="text-2xl font-bold">Thank You!</h2>
          <p className="text-green-100 mt-2">Your order has been placed successfully</p>
        </div>

        {/* Order Summary */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
          
          <div className="space-y-3 mb-6">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Items Ordered:</span>
              <span className="font-semibold">{orderSummary.totalItems} item{orderSummary.totalItems > 1 ? 's' : ''}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">₹{orderSummary.subtotal}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Shipping:</span>
              <span className="font-semibold text-green-600">Free</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Tax (18% GST):</span>
              <span className="font-semibold">₹{orderSummary.tax}</span>
            </div>
            
            <div className="flex justify-between py-3 text-lg font-bold text-gray-900 bg-gray-50 px-3 rounded">
              <span>Total Paid:</span>
              <span className="text-green-600">₹{orderSummary.total}</span>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h4 className="font-semibold text-blue-900 mb-2">What's Next?</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• You'll receive an order confirmation email shortly</li>
              <li>• Your items will be shipped within 2-3 business days</li>
              <li>• Track your order in the "My Orders" section</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleOkClick}
              disabled={isClearing}
              className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isClearing ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Clearing Cart...
                </div>
              ) : (
                'Continue Shopping'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
