import type { Carousel } from '@/types/domain';

const img = (id: string): string => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=85`;

export const mockCarousel: Carousel[] = [
  {
    id: 'c1',
    index: '01',
    title: 'Quiet luxury, loud craft',
    subtitle: 'Edit no. 14 - Considered menswear from across India',
    imageUri: img('1591047139829-d91aecb6caea'),
    cta: { label: 'Shop the edit', href: 'piqlo://edits/14' },
  },
  {
    id: 'c2',
    index: '02',
    title: 'New from Kartik Research',
    subtitle: 'Hand-loomed bombers and trousers, dropping today',
    imageUri: img('1604176354204-9268737828e4'),
    cta: { label: 'View collection', href: 'piqlo://designers/kartik-research' },
  },
  {
    id: 'c3',
    index: '03',
    title: 'House label essentials',
    subtitle: 'Built to last, priced to wear daily',
    imageUri: img('1521572163474-6864f9cf17ab'),
    cta: { label: 'Shop essentials', href: 'piqlo://categories/essentials' },
  },
];
