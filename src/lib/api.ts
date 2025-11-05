import { Product, CartItem } from '@/types';

const API_BASE_URL = 'http://localhost:3001';

// Products API
export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      cache: 'force-cache', // For SSG
    });
    if (!response.ok) {
      console.error('Failed to fetch products. Is JSON server running on port 3001?');
      return [];
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching products. Make sure JSON server is running:', error);
    return [];
  }
}

export async function getProductById(id: string | number): Promise<Product | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

// Cart API
export async function getCartItems(): Promise<CartItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      cache: 'no-store', // Always fetch fresh data for cart
    });
    if (!response.ok) {
      console.error('Failed to fetch cart items. Is JSON server running on port 3001?');
      return [];
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching cart items. Make sure JSON server is running:', error);
    return [];
  }
}

export async function addToCart(productId: string | number, quantity: number = 1): Promise<boolean> {
  try {
    // First, check if item already exists in cart
    const cartItems = await getCartItems();
    const existingItem = cartItems.find(item => item.productId == productId); // Use == for string/number comparison
    
    if (existingItem) {
      // Update existing item quantity
      const response = await fetch(`${API_BASE_URL}/cart/${existingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...existingItem,
          quantity: existingItem.quantity + quantity,
        }),
      });
      return response.ok;
    } else {
      // Get all products to find the price
      const products = await getProducts();
      const product = products.find(p => p.id == productId); // Use == to handle string/number comparison
      if (!product) {
        console.error('Product not found:', productId);
        return false;
      }
      
      const response = await fetch(`${API_BASE_URL}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          quantity,
          price: product.price,
        }),
      });
      return response.ok;
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
    return false;
  }
}

export async function removeFromCart(cartItemId: string | number): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      console.error(`Failed to remove cart item ${cartItemId}. Status: ${response.status}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error removing from cart:', error);
    return false;
  }
}

export async function updateCartQuantity(cartItemId: string | number, quantity: number): Promise<boolean> {
  try {
    const cartItems = await getCartItems();
    const item = cartItems.find(item => item.id == cartItemId); // Use == for string/number comparison
    if (!item) {
      console.error(`Cart item ${cartItemId} not found`);
      return false;
    }

    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...item,
        quantity,
      }),
    });
    
    if (!response.ok) {
      console.error(`Failed to update cart item ${cartItemId}. Status: ${response.status}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    return false;
  }
}

export async function clearCart(): Promise<boolean> {
  try {
    const cartItems = await getCartItems();
    
    // Delete all cart items
    const deletePromises = cartItems.map(item =>
      fetch(`${API_BASE_URL}/cart/${item.id}`, {
        method: 'DELETE',
      })
    );
    
    const responses = await Promise.all(deletePromises);
    return responses.every(response => response.ok);
  } catch (error) {
    console.error('Error clearing cart:', error);
    return false;
  }
}
