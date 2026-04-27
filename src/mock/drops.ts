import { fashionImage } from '@/lib/imagery';
import type { Drop } from '@/types/domain';

const HOUR = 1000 * 60 * 60;
const DAY = 24 * HOUR;

export const mockDrops: Drop[] = [
  {
    id: 'drop-04',
    number: 'DROP 04',
    title: 'Cotton Atelier',
    subtitle: 'Heavyweight Indian cotton, woven in Erode.',
    description:
      'A capsule of sixteen pieces in heavyweight Indian cotton — woven in Erode, cut in Mumbai. Limited to 200 per piece.',
    scheduledAt: Date.now() - 2 * HOUR,
    endsAt: Date.now() + 23 * HOUR,
    isLive: true,
    imageUri: fashionImage('drop', 'piqlo-drop-04-cotton-atelier'),
    pieceCount: 16,
  },
  {
    id: 'drop-05',
    number: 'DROP 05',
    title: 'Indigo Project',
    subtitle: 'Selvedge denim, dyed in small batches.',
    description:
      'A small-batch denim project. Five silhouettes, dyed in indigo by hand, finished by machine.',
    scheduledAt: Date.now() + 7 * DAY,
    endsAt: Date.now() + 14 * DAY,
    isLive: false,
    imageUri: fashionImage('drop', 'piqlo-drop-05-indigo'),
    pieceCount: 5,
  },
  {
    id: 'drop-06',
    number: 'DROP 06',
    title: 'White Shirt Edit',
    subtitle: 'Five takes on the most considered shirt.',
    description:
      'A white shirt edit. Five takes — from soft poplin to heavyweight oxford. Built to wear with everything.',
    scheduledAt: Date.now() + 14 * DAY,
    endsAt: Date.now() + 21 * DAY,
    isLive: false,
    imageUri: fashionImage('drop', 'piqlo-drop-06-white-shirt'),
    pieceCount: 5,
  },
];
