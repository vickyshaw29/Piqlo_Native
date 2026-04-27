import { useCallback, useMemo, useState } from 'react';

import type { FilterValues, SortKey, StatusKey } from '@/components/organisms';
import type { Product } from '@/types/domain';

export interface AppliedChip {
  id: string;
  label: string;
  remove: () => void;
}

export interface PLPState {
  products: Product[];
  filters: FilterValues;
  appliedChips: AppliedChip[];
  sizeOptions: { id: string; label: string }[];
  colorOptions: { id: string; name: string; hex: string }[];
  categoryOptions: { id: string; label: string }[];
  setFilters: (next: FilterValues) => void;
  clearFilters: () => void;
  countMatches: (draft: FilterValues) => number;
}

const PRICE_BUCKETS: Record<NonNullable<FilterValues['priceRange']>, [number, number]> = {
  'under-2k': [0, 1999],
  '2k-5k': [2000, 4999],
  '5k-15k': [5000, 14999],
  '15k-50k': [15000, 49999],
  'over-50k': [50000, Number.POSITIVE_INFINITY],
};

const PRICE_LABEL: Record<NonNullable<FilterValues['priceRange']>, string> = {
  'under-2k': 'UNDER 2K',
  '2k-5k': '2K - 5K',
  '5k-15k': '5K - 15K',
  '15k-50k': '15K - 50K',
  'over-50k': '50K+',
};

const STATUS_LABEL: Record<Exclude<StatusKey, 'all'>, string> = {
  sale: 'ON SALE',
  'back-in-stock': 'BACK IN STOCK',
  'in-my-size': 'IN MY SIZE',
};

const CATEGORY_LABEL: Record<string, string> = {
  jackets: 'Outerwear',
  shirts: 'Shirts',
  trousers: 'Trousers',
  tshirts: 'Tees',
  knitwear: 'Knits',
  shoes: 'Shoes',
  bags: 'Bags',
  accessories: 'Accessories',
  underwear: 'Underwear',
};

export const EMPTY_FILTERS: FilterValues = {
  status: 'all',
  categoryIds: [],
  sizeIds: [],
  colorIds: [],
  priceRange: undefined,
  sort: 'newest',
};

const matchesFilters = (product: Product, f: FilterValues): boolean => {
  if (f.status === 'sale' && !product.originalPrice) return false;
  if (f.status === 'back-in-stock' && !product.inStock) return false;
  if (f.categoryIds.length > 0 && !f.categoryIds.includes(product.category)) {
    return false;
  }
  if (f.sizeIds.length > 0) {
    const productSizeIds = product.sizes.map((s) => s.id);
    if (!f.sizeIds.some((id) => productSizeIds.includes(id))) return false;
  }
  if (f.colorIds.length > 0) {
    const productColorIds = product.colors.map((c) => c.id);
    if (!f.colorIds.some((id) => productColorIds.includes(id))) return false;
  }
  if (f.priceRange) {
    const [min, max] = PRICE_BUCKETS[f.priceRange];
    if (product.price < min || product.price > max) return false;
  }
  return true;
};

const sortProducts = (list: Product[], key: SortKey): Product[] => {
  const next = [...list];
  switch (key) {
    case 'price-asc':
      return next.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return next.sort((a, b) => b.price - a.price);
    case 'on-sale-first':
      return next.sort(
        (a, b) =>
          Number(Boolean(b.originalPrice)) - Number(Boolean(a.originalPrice)),
      );
    case 'newest':
    default:
      return next.sort(
        (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)),
      );
  }
};

export const usePLPState = (source: Product[]): PLPState => {
  const [filters, setFilters] = useState<FilterValues>(EMPTY_FILTERS);

  const sizeOptions = useMemo(() => {
    const map = new Map<string, string>();
    source.forEach((p) => p.sizes.forEach((s) => map.set(s.id, s.label)));
    return Array.from(map.entries()).map(([id, label]) => ({ id, label }));
  }, [source]);

  const colorOptions = useMemo(() => {
    const map = new Map<string, { id: string; name: string; hex: string }>();
    source.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.id)) map.set(c.id, { id: c.id, name: c.name, hex: c.hex });
      }),
    );
    return Array.from(map.values());
  }, [source]);

  const categoryOptions = useMemo(() => {
    const ids = new Set<string>();
    source.forEach((p) => ids.add(p.category));
    return Array.from(ids).map((id) => ({
      id,
      label: CATEGORY_LABEL[id] ?? id,
    }));
  }, [source]);

  const products = useMemo(() => {
    const filtered = source.filter((p) => matchesFilters(p, filters));
    return sortProducts(filtered, filters.sort);
  }, [source, filters]);

  const sizeLabelById = useMemo(() => {
    const map = new Map<string, string>();
    sizeOptions.forEach((s) => map.set(s.id, s.label));
    return map;
  }, [sizeOptions]);

  const colorNameById = useMemo(() => {
    const map = new Map<string, string>();
    colorOptions.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [colorOptions]);

  const categoryLabelById = useMemo(() => {
    const map = new Map<string, string>();
    categoryOptions.forEach((c) => map.set(c.id, c.label));
    return map;
  }, [categoryOptions]);

  const appliedChips = useMemo<AppliedChip[]>(() => {
    const chips: AppliedChip[] = [];
    if (filters.status !== 'all') {
      chips.push({
        id: `status-${filters.status}`,
        label: STATUS_LABEL[filters.status],
        remove: () => setFilters((p) => ({ ...p, status: 'all' })),
      });
    }
    filters.categoryIds.forEach((id) => {
      chips.push({
        id: `cat-${id}`,
        label: (categoryLabelById.get(id) ?? id).toUpperCase(),
        remove: () =>
          setFilters((p) => ({
            ...p,
            categoryIds: p.categoryIds.filter((c) => c !== id),
          })),
      });
    });
    filters.sizeIds.forEach((id) => {
      chips.push({
        id: `size-${id}`,
        label: `SIZE ${(sizeLabelById.get(id) ?? id).toUpperCase()}`,
        remove: () =>
          setFilters((p) => ({
            ...p,
            sizeIds: p.sizeIds.filter((s) => s !== id),
          })),
      });
    });
    filters.colorIds.forEach((id) => {
      chips.push({
        id: `color-${id}`,
        label: (colorNameById.get(id) ?? id).toUpperCase(),
        remove: () =>
          setFilters((p) => ({
            ...p,
            colorIds: p.colorIds.filter((c) => c !== id),
          })),
      });
    });
    if (filters.priceRange) {
      const range = filters.priceRange;
      chips.push({
        id: `price-${range}`,
        label: PRICE_LABEL[range],
        remove: () => setFilters((p) => ({ ...p, priceRange: undefined })),
      });
    }
    return chips;
  }, [filters, sizeLabelById, colorNameById, categoryLabelById]);

  const clearFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  const countMatches = useCallback(
    (draft: FilterValues) => source.filter((p) => matchesFilters(p, draft)).length,
    [source],
  );

  return {
    products,
    filters,
    appliedChips,
    sizeOptions,
    colorOptions,
    categoryOptions,
    setFilters,
    clearFilters,
    countMatches,
  };
};
