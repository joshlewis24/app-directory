export interface Product {
  id: string | number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  description: string;
}

export interface CartItem {
  id?: string | number;
  productId: string | number;
  quantity: number;
  price: number;
  product?: Product;
}
