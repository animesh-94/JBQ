import { Facebook, Instagram, Linkedin, MessageCircle, Youtube } from 'lucide-react';
import {
  WordmarkRevealFooter,
  type FooterColumn,
  type FooterSocial,
} from '@/components/ui/wordmark-reveal-footer';
import type { ProductCategory } from '@/types/jewelry';
import { JBQ_CONTACT } from '@/data/collections';

interface JbqWordmarkFooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onSelectCollection: (collectionName: string) => void;
  onInquireTopic: (topic: string) => void;
  onOpenQueeniePage: () => void;
  onOpenCelebsPage: () => void;
}

const SOCIALS: FooterSocial[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/jewelsbyqueenie/',
    icon: <Facebook />,
  },
  {
    label: 'Instagram',
    href: JBQ_CONTACT.instagram,
    icon: <Instagram />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/jewels-by-queenie/',
    icon: <Linkedin />,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCr7GYjcXZnZ7H-8AOzL1ykg',
    icon: <Youtube />,
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${JBQ_CONTACT.whatsappNumber}`,
    icon: <MessageCircle />,
  },
];

const CATEGORY_MAP: Record<string, ProductCategory> = {
  Brooches: 'Bespoke & Men',
  Buttons: 'Bespoke & Men',
  Cufflinks: 'Bespoke & Men',
  'Cuffs & Bracelets': 'Cuffs & Bracelets',
  Earrings: 'Earrings',
  Haircomb: 'Bespoke & Men',
  Necklaces: 'Necklaces',
  Pendants: 'Pendants',
  Rings: 'Rings',
  Sets: 'Necklaces',
  Watches: 'Bespoke & Men',
};

const KNOWN_COLLECTIONS = new Set([
  'Animalia',
  'Cleopatra',
  'Emerald',
  'Festive',
  'Fire & Ice',
  'Red Carpet',
]);

export function JbqWordmarkFooter({
  onSelectCategory,
  onSelectCollection,
  onInquireTopic,
  onOpenQueeniePage,
  onOpenCelebsPage,
}: JbqWordmarkFooterProps) {
  const scrollToReels = () => {
    const el = document.getElementById('viral-reels');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCollectionClick = (name: string) => {
    if (name === 'Emerald' || name === 'Ruby') {
      onSelectCollection('Emerald & Ruby');
      return;
    }
    if (name === 'Festive') {
      onSelectCollection('Festive & Bridal');
      return;
    }
    if (KNOWN_COLLECTIONS.has(name)) {
      onSelectCollection(name);
      return;
    }
    onInquireTopic(`${name} Collection — Private Archive Inquiry`);
  };

  const columns: FooterColumn[] = [
    {
      title: 'Categories',
      links: [
        'Brooches',
        'Buttons',
        'Cufflinks',
        'Cuffs & Bracelets',
        'Earrings',
        'Haircomb',
        'Necklaces',
        'Pendants',
        'Rings',
        'Sets',
        'Watches',
      ].map((label) => ({
        label,
        onClick: () => onSelectCategory(CATEGORY_MAP[label] ?? 'All'),
      })),
    },
    {
      title: 'Collections',
      twoColumns: true,
      links: [
        'Animalia',
        'Imperial',
        'Classic',
        'Martini',
        'Cleopatra',
        "Men's Collection",
        'Dazzling Diamonds',
        'Mix & Match',
        'Emerald',
        'Red Carpet',
        'Festive',
        'Ruby',
        'Fire & Ice',
        'Vasuki',
        'Gift',
        'Vibgyor',
        'Hair Accessories',
        'Vintage',
        'Ikebana',
      ].map((label) => ({
        label,
        onClick: () => handleCollectionClick(label),
      })),
    },
    {
      title: 'Info',
      links: [
        { label: 'About Us', onClick: onOpenQueeniePage },
        { label: 'Celebs', onClick: onOpenCelebsPage },
        { label: 'Celeb Speaks', onClick: onOpenCelebsPage },
        {
          label: 'Events',
          onClick: () => onInquireTopic('Private Trunk Shows & JBQ Events'),
        },
        { label: 'Videos', onClick: scrollToReels },
        { label: 'Media', onClick: onOpenQueeniePage },
      ],
    },
  ];

  return (
    <WordmarkRevealFooter
      id="ateliers"
      wordmark="JEWELS BY QUEENIE"
      brand={{
        name: 'Jewels By Queenie',
        logoSrc: '/images/jbq-logo.png',
        blurb:
          "‘Jewels By Queenie’ is characterised by intricate craft, spectacular design and undeniable glamour.",
        ctaLabel: 'Know More',
        onCtaClick: onOpenQueeniePage,
      }}
      columns={columns}
      contact={{
        title: 'Contact Us',
        companyName: 'Jewels By Queenie',
        addressLines: ['A008, Poornima Apts', 'Peddar Road, Mumbai-26'],
        email: JBQ_CONTACT.email,
        phone: JBQ_CONTACT.phoneDisplay,
      }}
      socials={SOCIALS}
      showLegal={false}
      seamlessTop
      reflection
      reveal="inView"
      className="pb-10"
    />
  );
}
