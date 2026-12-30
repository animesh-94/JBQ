import type { ProductCategory } from '@/types/jewelry';

export interface NavCategoryItem {
  label: string;
  targetCategory: ProductCategory;
  previewImage: string;
  previewTitle: string;
  previewRef: string;
  productId?: string;
}

export interface NavCollectionItem {
  label: string;
  filterName?: string;
  tagline: string;
  previewImage: string;
}

export interface NavEventItem {
  title: string;
  location: string;
  detail: string;
}

export const JBQ_NAV_CATEGORIES: NavCategoryItem[] = [
  {
    label: 'Brooches',
    targetCategory: 'Bespoke & Men',
    previewImage: '/images/products/jbq-6130.jpg',
    previewTitle: 'Heritage Sculpted Motif',
    previewRef: 'T-162',
    productId: 'jbq-6130',
  },
  {
    label: 'Buttons',
    targetCategory: 'Bespoke & Men',
    previewImage: '/images/products/jbq-6177.jpg',
    previewTitle: 'Couture Gold Dress Studs',
    previewRef: 'T-222',
    productId: 'jbq-6177',
  },
  {
    label: 'Cuffs & Bracelets',
    targetCategory: 'Cuffs & Bracelets',
    previewImage: '/images/products/jbq-6128.jpg',
    previewTitle: 'Jardin Royal Ruby & Emerald Cuff',
    previewRef: 'J-1806',
    productId: 'jbq-6128',
  },
  {
    label: 'Cufflinks',
    targetCategory: 'Bespoke & Men',
    previewImage: '/images/products/jbq-6177.jpg',
    previewTitle: 'Royal Starfish Diamond Cufflinks',
    previewRef: 'T-222',
    productId: 'jbq-6177',
  },
  {
    label: 'Earrings',
    targetCategory: 'Earrings',
    previewImage: '/images/products/jbq-6187.jpg',
    previewTitle: 'Art Deco Emerald & Baguette Drops',
    previewRef: 'J-1873',
    productId: 'jbq-6187',
  },
  {
    label: 'Haircomb',
    targetCategory: 'Bespoke & Men',
    previewImage: '/images/products/jbq-6135.jpg',
    previewTitle: 'Jeweled Couture Hair Ornament',
    previewRef: 'T-211',
    productId: 'jbq-6135',
  },
  {
    label: 'Necklaces',
    targetCategory: 'Necklaces',
    previewImage: '/images/products/jbq-6174.jpg',
    previewTitle: 'Ruby & Diamond Couture Collar',
    previewRef: 'J-1827',
    productId: 'jbq-6174',
  },
  {
    label: 'Pendants',
    targetCategory: 'Pendants',
    previewImage: '/images/products/jbq-3690.jpg',
    previewTitle: 'Diamond Gothic Key Pendant',
    previewRef: 'T-96',
    productId: 'jbq-3690',
  },
  {
    label: 'Rings',
    targetCategory: 'Rings',
    previewImage: '/images/products/jbq-6135.jpg',
    previewTitle: 'Papillon Lady Butterfly Ring',
    previewRef: 'T-211',
    productId: 'jbq-6135',
  },
  {
    label: 'Watches',
    targetCategory: 'Bespoke & Men',
    previewImage: '/images/products/jbq-5007.jpg',
    previewTitle: 'Queenie Baguette Diamond Timepiece',
    previewRef: 'J-1256',
    productId: 'jbq-5007',
  },
];

export const JBQ_NAV_COLLECTIONS: NavCollectionItem[] = [
  {
    label: 'Animalia',
    filterName: 'Animalia',
    tagline: 'Bringing the realm of nature from fine sketches into sculptural precious jewellery.',
    previewImage: '/images/products/jbq-6128.jpg',
  },
  {
    label: 'Classic',
    tagline: 'Timeless diamond and gemstone silhouettes crafted to endure across generations.',
    previewImage: '/images/products/jbq-6147.jpg',
  },
  {
    label: 'Cleopatra',
    filterName: 'Cleopatra',
    tagline: 'Sculpted yellow gold and precious stones radiating the power of an imperial age.',
    previewImage: '/images/products/jbq-6084.jpg',
  },
  {
    label: 'Dazzling Diamonds',
    filterName: 'Fire & Ice',
    tagline: 'Architectural baguette and brilliant-cut diamonds engineered for pure radiance.',
    previewImage: '/images/products/jbq-6092.jpg',
  },
  {
    label: 'Emerald',
    filterName: 'Emerald & Ruby',
    tagline: 'Lush Colombian-hue emeralds framed in fine diamonds for sovereign harmony.',
    previewImage: '/images/products/jbq-6187.jpg',
  },
  {
    label: 'Festive',
    filterName: 'Festive & Bridal',
    tagline: 'Royal Indian bridal heritage elevated with Queenie Singh’s distinctive modern accents.',
    previewImage: '/images/reels/reel-08.jpg',
  },
  {
    label: 'Fire & Ice',
    filterName: 'Fire & Ice',
    tagline: 'An exotic, first-of-its-kind blend of colored ice diamonds and white diamonds.',
    previewImage: '/images/products/jbq-6071.jpg',
  },
  {
    label: 'Gift',
    tagline: 'Intimate fine-gold tokens and diamond talismans curated for milestone gifting.',
    previewImage: '/images/products/jbq-3690.jpg',
  },
  {
    label: 'Hair Accessories',
    tagline: 'Bespoke jeweled haircombs and ornaments designed for red-carpet and bridal styling.',
    previewImage: '/images/products/jbq-6135.jpg',
  },
  {
    label: 'Ikebana',
    tagline: 'Botanical balance and poetic asymmetry translated into precious gemstones.',
    previewImage: '/images/products/jbq-6128.jpg',
  },
  {
    label: 'Imperial',
    filterName: 'Red Carpet',
    tagline: 'Majestic heirloom collars and regal colour stones crafted for grand occasions.',
    previewImage: '/images/products/jbq-6174.jpg',
  },
  {
    label: 'Martini',
    tagline: 'Big, bold stones glittering unabashedly atop sensually carved gold.',
    previewImage: '/images/products/jbq-6196.jpg',
  },
  {
    label: 'Men’s Collection',
    tagline: 'Sovereign diamond cufflinks, bespoke dress buttons, and sculptural fine watches.',
    previewImage: '/images/products/jbq-6177.jpg',
  },
  {
    label: 'Mix & Match',
    tagline: 'Versatile contemporary pieces styled effortlessly from daytime tailoring to gala nights.',
    previewImage: '/images/products/jbq-6090.jpg',
  },
  {
    label: 'Red Carpet',
    filterName: 'Red Carpet',
    tagline: 'Dramatic spotlight creations embellished with rare stones and undeniable panache.',
    previewImage: '/images/products/jbq-6174.jpg',
  },
  {
    label: 'Ruby',
    filterName: 'Emerald & Ruby',
    tagline: 'Deep crimson rubies articulated with fine diamonds in luminous 18kt gold.',
    previewImage: '/images/products/jbq-6122.jpg',
  },
  {
    label: 'Vasuki',
    tagline: 'Fluid serpentine silhouettes that glide gracefully across the wrist and collarbone.',
    previewImage: '/images/products/jbq-6071.jpg',
  },
  {
    label: 'Vibgyor',
    tagline: 'A vivid spectrum of natural colour stones celebrating bold Art Deco symmetry.',
    previewImage: '/images/products/jbq-6198.jpeg',
  },
  {
    label: 'Vintage',
    tagline: 'Glittering geometric patterns of gold and diamonds with an heirloom Art Deco soul.',
    previewImage: '/images/products/jbq-5007.jpg',
  },
];

export const JBQ_NAV_EVENTS: NavEventItem[] = [
  {
    title: 'Peddar Road Flagship Salon',
    location: 'Mumbai · Private Appointments',
    detail: 'Experience one-on-one haute joaillerie consultations at our flagship Mumbai salon.',
  },
  {
    title: 'International Trunk Shows',
    location: 'London · Dubai · Hong Kong',
    detail: 'Seasonal private previews and bespoke fittings hosted across global capitals.',
  },
  {
    title: 'Royal Treatment in Geneva',
    location: 'Geneva · Haute Couture Showcase',
    detail: 'Landmark international exhibition celebrating Queenie Singh’s high-jewellery archive.',
  },
  {
    title: 'Baselworld Luxury Presentation',
    location: 'Basel · Fine Jewellery & Watches',
    detail: 'Unveiling Queenie Fine Watches and signature Art Deco diamond couture on the world stage.',
  },
];

export const JBQ_SUB_BRANDS = [
  { name: 'Queenie Fine Jewellery', note: 'Haute Joaillerie' },
  { name: 'Queenie Fine Watches', note: 'Jeweled Timepieces' },
  { name: 'Tiara', note: 'Contemporary Couture' },
];
