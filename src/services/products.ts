import { mockProducts } from '@/mock';
import type { Product } from '@/types/domain';

const SIMULATED_LATENCY_MS = 240;

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export interface ProductListParams {
  category?: string;
  designer?: string;
  isNew?: boolean;
  onSale?: boolean;
  size?: string;
  query?: string;
}

const matchesQuery = (product: Product, query: string): boolean => {
  const q = query.toLowerCase();
  return (
    product.title.toLowerCase().includes(q) ||
    product.designer.name.toLowerCase().includes(q) ||
    product.category.toLowerCase().includes(q)
  );
};

export const fetchProducts = async (
  params: ProductListParams = {},
): Promise<Product[]> => {
  await wait(SIMULATED_LATENCY_MS);
  return mockProducts.filter((p) => {
    if (params.category && p.category !== params.category) return false;
    if (params.designer && p.designer.slug !== params.designer) return false;
    if (params.isNew && !p.isNew) return false;
    if (params.onSale && !p.originalPrice) return false;
    if (params.query && !matchesQuery(p, params.query)) return false;
    return true;
  });
};

export const fetchProduct = async (id: string): Promise<Product | null> => {
  await wait(SIMULATED_LATENCY_MS);
  return mockProducts.find((p) => p.id === id) ?? null;
};

export const productsKeys = {
  all: ['products'] as const,
  list: (params: ProductListParams) => ['products', 'list', params] as const,
  detail: (id: string) => ['products', 'detail', id] as const,
};
