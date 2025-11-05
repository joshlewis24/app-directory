'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { addToCart as apiAddToCart, removeFromCart as apiRemoveFromCart, updateCartQuantity as apiUpdateCartQuantity, clearCart as apiClearCart } from '@/lib/api';

export async function addToCartAction(productId: string | number, quantity: number = 1) {
  const success = await apiAddToCart(productId, quantity);
  
  if (success) {
    // Revalidate pages that show cart data
    revalidatePath('/cart');
    revalidatePath('/');
    revalidateTag('cart');
  }
  
  return success;
}

export async function removeFromCartAction(cartItemId: string | number) {
  const success = await apiRemoveFromCart(cartItemId);
  
  if (success) {
    // Revalidate pages that show cart data
    revalidatePath('/cart');
    revalidatePath('/');
    revalidateTag('cart');
  }
  
  return success;
}

export async function updateCartQuantityAction(cartItemId: string | number, quantity: number) {
  const success = await apiUpdateCartQuantity(cartItemId, quantity);
  
  if (success) {
    // Revalidate pages that show cart data
    revalidatePath('/cart');
    revalidatePath('/');
    revalidateTag('cart');
  }
  
  return success;
}

export async function clearCartAction() {
  const success = await apiClearCart();
  
  if (success) {
    // Revalidate pages that show cart data
    revalidatePath('/cart');
    revalidatePath('/');
    revalidateTag('cart');
  }
  
  return success;
}
