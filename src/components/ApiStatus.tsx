'use client';

import { useState, useEffect } from 'react';

export default function ApiStatus() {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkApiStatus() {
      try {
        const response = await fetch('http://localhost:3001/products');
        setIsOnline(response.ok);
      } catch (error) {
        setIsOnline(false);
      }
    }
    
    checkApiStatus();
    
    // Check every 10 seconds
    const interval = setInterval(checkApiStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  if (isOnline === null) return null;

  return (
    <div className={`fixed top-16 right-4 z-50 px-3 py-2 rounded-md text-sm font-medium ${
      isOnline 
        ? 'bg-green-100 text-green-800 border border-green-200' 
        : 'bg-red-100 text-red-800 border border-red-200'
    }`}>
      {isOnline ? '✅ API Connected' : '❌ API Offline - Start JSON Server'}
    </div>
  );
}
