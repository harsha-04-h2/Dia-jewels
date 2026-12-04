import { assets } from './assets';

export type Category =
  | 'Rings'
  | 'Earrings'
  | 'Necklaces'
  | 'Bracelets'
  | 'Pendants';

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  metal: string;
  metals: string[];
  carat: number;
  shape: string;
  clarity: string;
  color: string;
  occasion: string;
  description: string;
  image: string;
  alternate: string;
  tag?: string;
};

export const categories: Category[] = [
  'Rings',
  'Earrings',
  'Necklaces',
  'Bracelets',
  'Pendants',
];

export const metals = ['Yellow gold', 'White gold', 'Rose gold'] as const;
export type Metal = (typeof metals)[number];

export const occasions = [
  'Everyday Elegance',
  'Engagement & Weddings',
  'Anniversary Gifts',
  'Statement Jewellery',
  'Celebrations',
] as const;
export type Occasion = (typeof occasions)[number];

export const shapes = ['Round', 'Oval', 'Pear', 'Emerald', 'Cushion', 'Marquise'] as const;
export type Shape = (typeof shapes)[number];

export type PriceFilter = 'all' | 'under50' | '50to150' | 'over150';
export type ProductSort = 'featured' | 'price-asc' | 'price-desc' | 'name';

export type ProductFilters = {
  category?: Category | 'All';
  price?: PriceFilter;
  metal?: Metal | 'All';
  occasion?: Occasion | 'All';
  shape?: Shape | 'All';
  query?: string;
  sort?: ProductSort;
};

type ProductKey =
  | 'eternelle'
  | 'serena'
  | 'aurora'
  | 'celeste'
  | 'lumiere'
  | 'ivy'
  | 'aria'
  | 'solene'
  | 'riviere'
  | 'muse'
  | 'anais'
  | 'aurelie'
  | 'elara'
  | 'noa'
  | 'fleur'
  | 'amara';

type ProductSeed = Omit<Product, 'image' | 'alternate'> & { key: ProductKey };

function withImages({ key, ...product }: ProductSeed): Product {
  return {
    ...product,
    image: assets[key],
    alternate: assets[`${key}Alt`],
  };
}

const allMetals = [...metals];

export const products: Product[] = [
  withImages({
    key: 'eternelle',
    id: 'eternelle',
    slug: 'eternelle-round-solitaire-ring',
    name: 'Éternelle Round Solitaire Ring',
    category: 'Rings',
    price: 148000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 2,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Engagement & Weddings',
    description:
      'A round brilliant centre stone sits in a refined six-claw setting, with a slender polished band that keeps the silhouette timeless and light.',
    tag: 'Bestseller',
  }),
  withImages({
    key: 'serena',
    id: 'serena',
    slug: 'serena-oval-pave-ring',
    name: 'Serena Oval Pavé Ring',
    category: 'Rings',
    price: 125000,
    metal: 'White gold',
    metals: allMetals,
    carat: 1.5,
    shape: 'Oval',
    clarity: 'VS2',
    color: 'F',
    occasion: 'Engagement & Weddings',
    description:
      'An oval-cut centre stone is framed by a fine pavé-set shoulder, creating a graceful profile with a softly elongated line.',
    tag: 'Signature',
  }),
  withImages({
    key: 'aurora',
    id: 'aurora',
    slug: 'aurora-toi-et-moi-ring',
    name: 'Aurora Toi et Moi Ring',
    category: 'Rings',
    price: 278000,
    metal: 'Rose gold',
    metals: allMetals,
    carat: 1.0,
    shape: 'Pear',
    clarity: 'VS2',
    color: 'F',
    occasion: 'Anniversary Gifts',
    description:
      'A pear-cut stone meets an emerald-cut stone in an expressive toi et moi setting, balanced across a warm rose-gold band.',
    tag: 'New',
  }),
  withImages({
    key: 'celeste',
    id: 'celeste',
    slug: 'celeste-round-eternity-band',
    name: 'Céleste Round Eternity Band',
    category: 'Rings',
    price: 168000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 0.9,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Anniversary Gifts',
    description:
      'A continuous line of round brilliant stones encircles the band in a low, considered setting made for stacking or wearing alone.',
  }),
  withImages({
    key: 'lumiere',
    id: 'lumiere',
    slug: 'lumiere-round-stud-earrings',
    name: 'Lumière Round Stud Earrings',
    category: 'Earrings',
    price: 76000,
    metal: 'White gold',
    metals: allMetals,
    carat: 0.5,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Everyday Elegance',
    description:
      'A matched pair of round brilliant stones in classic claw settings offers a quietly luminous finish for daily wear.',
    tag: 'Bestseller',
  }),
  withImages({
    key: 'ivy',
    id: 'ivy',
    slug: 'ivy-pear-drop-earrings',
    name: 'Ivy Pear Drop Earrings',
    category: 'Earrings',
    price: 94000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 0.7,
    shape: 'Pear',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Celebrations',
    description:
      'Two pear-shaped stones form elegant drops, suspended from delicate settings that move gently with the wearer.',
  }),
  withImages({
    key: 'aria',
    id: 'aria',
    slug: 'aria-diamond-hoop-earrings',
    name: 'Aria Diamond Hoop Earrings',
    category: 'Earrings',
    price: 189000,
    metal: 'Rose gold',
    metals: allMetals,
    carat: 1.2,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Statement Jewellery',
    description:
      'A sculpted pair of gold hoops is set with a close row of round stones along the front-facing curve for a polished statement.',
    tag: 'New',
  }),
  withImages({
    key: 'solene',
    id: 'solene',
    slug: 'solene-emerald-cut-stud-earrings',
    name: 'Solène Emerald-Cut Stud Earrings',
    category: 'Earrings',
    price: 109000,
    metal: 'White gold',
    metals: allMetals,
    carat: 0.6,
    shape: 'Emerald',
    clarity: 'VS2',
    color: 'F',
    occasion: 'Celebrations',
    description:
      'A matched pair of emerald-cut stones is held in clean four-claw settings, bringing crisp geometry to a classic stud silhouette.',
  }),
  withImages({
    key: 'riviere',
    id: 'riviere',
    slug: 'riviere-round-tennis-necklace',
    name: 'Rivière Round Tennis Necklace',
    category: 'Necklaces',
    price: 320000,
    metal: 'White gold',
    metals: allMetals,
    carat: 3.0,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Statement Jewellery',
    description:
      'A flexible necklace traces the neckline with a continuous sequence of round brilliant stones in a refined shared setting.',
    tag: 'Signature',
  }),
  withImages({
    key: 'muse',
    id: 'muse',
    slug: 'muse-layered-diamond-necklace',
    name: 'Muse Layered Diamond Necklace',
    category: 'Necklaces',
    price: 128000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 0.45,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Everyday Elegance',
    description:
      'Fine layered gold chains meet at three bezel diamond stations, designed to bring an easy, considered accent to an open neckline.',
  }),
  withImages({
    key: 'anais',
    id: 'anais',
    slug: 'anais-diamond-collar-necklace',
    name: 'Anaïs Diamond Collar Necklace',
    category: 'Necklaces',
    price: 298000,
    metal: 'White gold',
    metals: allMetals,
    carat: 2.4,
    shape: 'Marquise',
    clarity: 'VS2',
    color: 'F',
    occasion: 'Statement Jewellery',
    description:
      'A close-fitting collar follows the curve of the neck, accented by leaf-shaped marquise motifs for a poised evening look.',
    tag: 'Limited edit',
  }),
  withImages({
    key: 'aurelie',
    id: 'aurelie',
    slug: 'aurelie-round-tennis-bracelet',
    name: 'Aurélie Round Tennis Bracelet',
    category: 'Bracelets',
    price: 229000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 1.5,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Anniversary Gifts',
    description:
      'Round brilliant stones form a supple line around the wrist, finished with a discreet clasp and a balanced everyday profile.',
  }),
  withImages({
    key: 'elara',
    id: 'elara',
    slug: 'elara-gold-diamond-bangle',
    name: 'Elara Gold Diamond Bangle',
    category: 'Bracelets',
    price: 165000,
    metal: 'Rose gold',
    metals: allMetals,
    carat: 0.8,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Celebrations',
    description:
      'A softly rounded gold bangle is finished with a neat row of round diamonds across its top for a modern, sculptural accent.',
    tag: 'New',
  }),
  withImages({
    key: 'noa',
    id: 'noa',
    slug: 'noa-bezel-chain-bracelet',
    name: 'Noa Bezel Chain Bracelet',
    category: 'Bracelets',
    price: 32000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 0.25,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Everyday Elegance',
    description:
      'A fine gold chain is punctuated by petite round diamonds in smooth bezels, making a light bracelet for effortless layering.',
  }),
  withImages({
    key: 'fleur',
    id: 'fleur',
    slug: 'fleur-floral-diamond-pendant',
    name: 'Fleur Floral Diamond Pendant',
    category: 'Pendants',
    price: 48000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 0.4,
    shape: 'Round',
    clarity: 'VS2',
    color: 'G',
    occasion: 'Celebrations',
    description:
      'Pear-shaped petals surround a round centre stone in a delicate pendant, suspended from a fine matching chain.',
  }),
  withImages({
    key: 'amara',
    id: 'amara',
    slug: 'amara-pear-diamond-pendant',
    name: 'Amara Pear Diamond Pendant',
    category: 'Pendants',
    price: 119000,
    metal: 'Yellow gold',
    metals: allMetals,
    carat: 0.75,
    shape: 'Pear',
    clarity: 'VS2',
    color: 'F',
    occasion: 'Anniversary Gifts',
    description:
      'A pear-cut centre stone rests in a graceful pendant setting, with a fine bail and chain that keep the drop beautifully simple.',
    tag: 'Bestseller',
  }),
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

function metalMultiplier(metal: string): number {
  return metal === 'White gold' ? 1.08 : metal === 'Rose gold' ? 1.04 : 1;
}

export function variantPrice(product: Product, metal: string): number {
  if (metal === product.metal) return product.price;
  return Math.round((product.price * metalMultiplier(metal)) / metalMultiplier(product.metal));
}

export function filterProducts(
  productList: Product[],
  filters: ProductFilters = {},
): Product[] {
  const {
    category = 'All',
    price = 'all',
    metal = 'All',
    occasion = 'All',
    shape = 'All',
    query = '',
    sort = 'featured',
  } = filters;
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filtered = productList.filter((product) => {
    if (category !== 'All' && product.category !== category) return false;

    if (price === 'under50' && product.price >= 50000) return false;
    if (price === '50to150' && (product.price < 50000 || product.price > 150000)) return false;
    if (price === 'over150' && product.price <= 150000) return false;

    if (metal !== 'All' && !product.metals.includes(metal)) return false;
    if (occasion !== 'All' && product.occasion !== occasion) return false;
    if (shape !== 'All' && product.shape !== shape) return false;

    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.category,
        product.shape,
        product.metal,
        product.metals.join(' '),
        product.occasion,
        product.description,
      ]
        .join(' ')
        .toLocaleLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }

    return true;
  });

  switch (sort) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return filtered.sort((a, b) => b.price - a.price);
    case 'name':
      return filtered.sort((a, b) => a.name.localeCompare(b.name));
    case 'featured':
    default:
      return filtered;
  }
}
