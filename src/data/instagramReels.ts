export interface InstagramReelPost {
  id: string;
  type: 'reel' | 'post';
  mediaUrl: string;
  posterUrl?: string;
  title: string;
  caption: string;
  tag: string;
  instagramUrl: string;
}

const IG_PROFILE = 'https://www.instagram.com/jewelsbyqueenie/';

export const REELS_COLUMN_1: InstagramReelPost[] = [
  {
    id: 'jbq-reel-film',
    type: 'reel',
    mediaUrl: '/videos/reel-campaign.mp4',
    posterUrl: '/images/reels/reel-01.jpg',
    title: 'Haute Joaillerie Film',
    caption: 'Couture craftsmanship in motion — Jewels by Queenie Campaign Film.',
    tag: 'REEL · CAMPAIGN',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-01',
    type: 'post',
    mediaUrl: '/images/reels/reel-01.jpg',
    title: 'Crimson Couture Collar',
    caption: 'Statement ruby & emerald bridal collar paired with cocktail ring on the runway.',
    tag: 'RUNWAY LOOK',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-05',
    type: 'post',
    mediaUrl: '/images/reels/reel-05.jpg',
    title: 'Evening Diamond Grace',
    caption: 'Hand-crafted diamond drops catching the spotlight at the Mumbai gala.',
    tag: 'RED CARPET',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-09',
    type: 'post',
    mediaUrl: '/images/reels/reel-09.jpg',
    title: 'Atelier Showcase',
    caption: 'Behind the brilliance — sculptural gold & gemstone artistry by Queenie Singh.',
    tag: 'ATELIER',
    instagramUrl: IG_PROFILE,
  },
];

export const REELS_COLUMN_2: InstagramReelPost[] = [
  {
    id: 'jbq-post-08',
    type: 'post',
    mediaUrl: '/images/reels/reel-08.jpg',
    title: 'Festive Bridal Royalty',
    caption: 'Heirloom bridal choker, matha patti, and chandbalis crafted in 18kt gold.',
    tag: 'BRIDAL COUTURE',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-reel-sushmita',
    type: 'reel',
    mediaUrl: '/videos/reel-sushmita.mp4',
    posterUrl: '/images/reels/reel-04.jpg',
    title: 'Iconic Muse · Sushmita Sen',
    caption: 'Timeless glamour — Sushmita Sen adorned in signature Jewels by Queenie.',
    tag: 'REEL · CELEBRITY',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-04',
    type: 'post',
    mediaUrl: '/images/reels/reel-04.jpg',
    title: 'Layered Diamond Cascade',
    caption: 'Multi-tier uncut & brilliant diamond necklace paired with emerald drops.',
    tag: 'FIRE & ICE',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-10',
    type: 'post',
    mediaUrl: '/images/reels/reel-10.jpg',
    title: 'Sovereign Silhouettes',
    caption: 'Bold geometric symmetry inspired by Queenie Singh’s signature Art Deco muse.',
    tag: 'CLEOPATRA',
    instagramUrl: IG_PROFILE,
  },
];

export const REELS_COLUMN_3: InstagramReelPost[] = [
  {
    id: 'jbq-post-02',
    type: 'post',
    mediaUrl: '/images/reels/reel-02.jpg',
    title: 'Runway Radiance',
    caption: 'Dramatic colour stones engineered to shimmer under every spotlight.',
    tag: 'RUNWAY REEL',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-06',
    type: 'post',
    mediaUrl: '/images/reels/reel-06.jpg',
    title: 'Emerald & Gold Harmony',
    caption: 'Lush carved emeralds anchored in brushed 18kt yellow gold.',
    tag: 'EMERALD ARCHIVE',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-reel-vault',
    type: 'reel',
    mediaUrl: '/videos/hero-bg.mp4',
    posterUrl: '/images/reels/reel-07.jpg',
    title: 'Inside The Vault',
    caption: 'A cinematic glimpse into the Jewels by Queenie signature presentation.',
    tag: 'REEL · VAULT',
    instagramUrl: IG_PROFILE,
  },
  {
    id: 'jbq-post-12',
    type: 'post',
    mediaUrl: '/images/reels/reel-12.jpg',
    title: 'Mumbai Finale',
    caption: 'Grand finale looks from the latest Jewels by Queenie luxury showcase.',
    tag: 'COUTURE FINALE',
    instagramUrl: IG_PROFILE,
  },
];
