export interface Product {
  id: number;
  title: string;
  slug: string;
  category: string;
  subcategory: string;
  brand: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  inStock: boolean;
  sold: number;
  description: string;
  material?: string;
  color?: string;
  department?: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  count: number;
  subcategories: string[];
}

export interface Brand {
  name: string;
  slug: string;
  image: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'Processing' | 'On the way' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  status: OrderStatus;
  date: string;
  items: OrderItem[];
  city: string;
  address: string;
  phone: string;
  shipping: number;
  total: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
}

export interface RegistrationRequest {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
}

export type RegistrationField = 'name' | 'email' | 'password' | 'phoneNumber';

export interface Address {
  id: string;
  name: string;
  city: string;
  street: string;
  phone: string;
}

export interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}
