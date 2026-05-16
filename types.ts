
export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  stock: number;
  images: string[];
  rating: number;
  reviews: Review[];
  isBestSeller?: boolean;
  isDeal?: boolean;
  brand?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
  shippingAddress: string;
}

export type Category = 'All' | 'Electronics' | 'Fashion' | 'Home Decor' | 'Sports & Gym' | 'Beauty' | 'Books' | 'Lifestyle';
