import type { Review } from '@/types/domain';

export const mockReviews: Review[] = [
  {
    id: 'r1',
    authorName: 'Aman I.',
    rating: 5,
    title: 'Holds shape after a wash',
    body:
      'Bought the M after a fit-finder check. Cotton has a real heft to it, and the cut sits clean at the hipbone. No drape break after the first wash.',
    createdAt: '2026-04-12',
    verified: true,
  },
  {
    id: 'r2',
    authorName: 'Meher B.',
    rating: 4,
    title: 'Good for the price',
    body:
      'Two stars for the unfussy cuff. Wish the back length was a touch longer for taller frames, but the proportions are otherwise considered.',
    createdAt: '2026-04-09',
    verified: true,
  },
  {
    id: 'r3',
    authorName: 'Ravi P.',
    rating: 5,
    title: 'Wardrobe staple',
    body:
      'Reads as a Sunday tee until you put it on. Then it does the job of an ALD piece at a third of the price.',
    createdAt: '2026-04-04',
    verified: false,
  },
];
