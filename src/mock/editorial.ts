import { fashionImage } from '@/lib/imagery';
import type { EditorialIssue } from '@/types/domain';

export const mockEditorial: EditorialIssue[] = [
  {
    id: 'issue-03',
    number: 'ISSUE 03',
    date: 'APRIL 2026',
    title: 'The tailored tee.',
    author: 'Meher Bajwa',
    readTimeMinutes: 6,
    imageUri: fashionImage('editorial', 'piqlo-issue-03-tailored-tee'),
    body:
      'For decades the t-shirt has been the loudest quiet garment in any wardrobe. We trace its turn from undergarment to artefact, and pick eight that get the proportions right.',
  },
  {
    id: 'issue-02',
    number: 'ISSUE 02',
    date: 'MARCH 2026',
    title: 'The monsoon coat.',
    author: 'Aman Iyer',
    readTimeMinutes: 5,
    imageUri: fashionImage('editorial', 'piqlo-issue-02-monsoon-coat'),
    body:
      'Light layers, fast-drying weaves, and what we wear when the monsoon rolls in. A short essay on dressing for the rains.',
  },
];
