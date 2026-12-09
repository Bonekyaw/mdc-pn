export interface UserRow {
  id: number;
  name: string | null;
  phone: string;
  password: string;
  role: string;
  status: string;
  lastLogin: string;
  error: number;
  profile: string | null;
  randToken: string;
  createdAt: string;
  updatedAt: string;
}

export interface OtpRow {
  id: number;
  phone: string;
  otp: string;
  rememberToken: string;
  verifyToken: string | null;
  count: number;
  error: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryRow {
  id: number;
  name: string;
  image: string;
}

export interface ColorRow {
  id: number;
  name: string;
  bgColor: string;
}

export interface SizeRow {
  id: number;
  name: string;
}

export interface ProductRow {
  id: number;
  brand: string;
  title: string;
  star: number;
  quantity: number;
  price: number;
  discount: number | null;
  image: string;
  description: string;
  categoryId: number;
}

export interface ImageRow {
  id: number;
  image: string;
  productId: number;
}

export type SqlValue = string | number | bigint | Buffer | null;
