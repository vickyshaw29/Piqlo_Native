type ImageSlot =
  | 'welcome'
  | 'notifications'
  | 'editorial'
  | 'drop'
  | 'pdpHero'
  | 'plpCard'
  | 'styleDNA'
  | 'lookbook'
  | 'avatar';

const unsplash = (id: string, w = 900): string =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const FASHION_EDITORIAL = [
  unsplash('1496747611176-843222e1e57c'),
  unsplash('1488161628813-04466f872be2'),
  unsplash('1492447166138-50c3889fccb1'),
  unsplash('1539109136881-3be0616acf4b'),
  unsplash('1521572163474-6864f9cf17ab'),
  unsplash('1487222477894-8943e31ef7b2'),
  unsplash('1492106087820-71f1a00d2b11'),
  unsplash('1583744946564-b52ac1c389c8'),
  unsplash('1551803091-e20673f15770'),
  unsplash('1539533018447-63fcce2678e3'),
  unsplash('1469334031218-e382a71b716b'),
];

const FASHION_PRODUCT = [
  unsplash('1525507119028-ed4c629a60a3'),
  unsplash('1495121605193-b116b5b9c5fe'),
  unsplash('1591047139829-d91aecb6caea'),
  unsplash('1539533018447-63fcce2678e3'),
];

const POOLS: Record<ImageSlot, string[]> = {
  welcome: FASHION_EDITORIAL,
  notifications: FASHION_EDITORIAL,
  editorial: FASHION_EDITORIAL,
  drop: FASHION_EDITORIAL,
  pdpHero: FASHION_EDITORIAL,
  plpCard: FASHION_PRODUCT,
  styleDNA: FASHION_EDITORIAL,
  lookbook: FASHION_EDITORIAL,
  avatar: FASHION_EDITORIAL,
};

const hashKey = (key: string | number): number => {
  const str = String(key);
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

export const fashionImage = (slot: ImageSlot, key: string | number): string => {
  const pool = POOLS[slot];
  const seed = hashKey(key);
  return pool[seed % pool.length];
};
