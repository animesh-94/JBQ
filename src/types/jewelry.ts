export type ProductCategory =
  | 'All'
  | 'Necklaces'
  | 'Earrings'
  | 'Rings'
  | 'Cuffs & Bracelets'
  | 'Pendants'
  | 'Bespoke & Men';

export interface JewelryProduct {
  id: string;
  referenceCode: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  collection: string;
  metal: string;
  gemstones: string[];
  description: string;
  image: string;
  featured?: boolean;
  heroShowcase?: boolean;
  availability: 'Available by Private Viewing' | 'Bespoke Commission' | 'One-of-a-Kind Atelier Piece';
}

export interface CollectionStory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  signatureElements: string;
  accentHue: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  preferredChannel: 'WhatsApp Concierge' | 'Private Phone Call' | 'Mumbai Boutique Appointment' | 'Private Video Viewing';
  preferredDate: string;
  notes: string;
}
