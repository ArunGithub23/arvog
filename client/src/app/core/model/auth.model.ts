export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface Product {
  id?: string;
  name: string;
  price: number;
  categoryId: string;
  stock: number;
  description?: string;
}

export interface Category {
  id?: string;
  name: string;
  description?: string;
}
