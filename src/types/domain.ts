export interface Designer {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export type ProductCategory =
  | 'shirts'
  | 'tshirts'
  | 'trousers'
  | 'jeans'
  | 'jackets'
  | 'knitwear'
  | 'shoes'
  | 'accessories';

export interface ProductImage {
  id: string;
  uri: string;
  blurhash?: string;
  alt?: string;
}

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
}

export interface ProductSize {
  id: string;
  label: string;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  designer: Designer;
  title: string;
  description: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  currency: string;
  images: ProductImage[];
  colors: ProductColor[];
  sizes: ProductSize[];
  inStock: boolean;
  rating?: number;
  reviewCount?: number;
  authenticated?: boolean;
  isNew?: boolean;
  isLimited?: boolean;
}

export interface CartLineItem {
  id: string;
  product: Product;
  colorId: string;
  sizeId: string;
  quantity: number;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault?: boolean;
  type?: 'home' | 'work' | 'other';
}

export type OrderStatus = 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'returned';

export interface OrderItem {
  productId: string;
  title: string;
  designerName: string;
  imageUri: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  placedAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  shippingAddress: Address;
  payment: {
    method: string;
    last4?: string;
  };
  estimatedDelivery?: string;
  trackingNumber?: string;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  phone: string;
  gender?: 'male' | 'female' | 'other';
  preferredSizes?: Record<string, string>;
  onboardingCompleted: boolean;
}

export interface Carousel {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  imageUri: string;
  cta?: { label: string; href: string };
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatarUri?: string;
  rating: number;
  title?: string;
  body: string;
  createdAt: string;
  verified?: boolean;
}

export interface Drop {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  scheduledAt: number;
  endsAt: number;
  isLive: boolean;
  imageUri: string;
  pieceCount: number;
  pieces?: ProductImage[];
}

export interface EditorialIssue {
  id: string;
  number: string;
  date: string;
  title: string;
  author: string;
  readTimeMinutes: number;
  imageUri: string;
  body: string;
}
