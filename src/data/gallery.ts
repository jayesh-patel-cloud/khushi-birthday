export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  orientation: 'portrait' | 'landscape';
  objectPosition?: string;
}

/**
 * All 9 personal photographs for Scene 04 — A Gallery of You.
 * Preserves natural orientation and safe focal framing so faces are never awkwardly cropped.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'waterfall-smile',
    src: 'assets/photos/waterfall-portrait.webp',
    alt: 'Khushi smiling back over her shoulder by a waterfall',
    caption: 'Pure radiance, wild water, and the smile that steals every room.',
    subtitle: 'Nature & Grace',
    orientation: 'portrait',
    objectPosition: 'center 35%',
  },
  {
    id: 'pink-peace',
    src: 'assets/photos/pink-peace-portrait.webp',
    alt: 'Khushi in a pink embroidered suit flashing peace signs',
    caption: 'Unfiltered joy—my favourite kind of sunshine.',
    subtitle: 'Radiant Joy',
    orientation: 'portrait',
    objectPosition: 'center 30%',
  },
  {
    id: 'temple-golden',
    src: 'assets/photos/temple-golden-hour.webp',
    alt: 'Couple portrait bathed in warm golden-hour sunlight',
    caption: 'Golden light suits us, especially when you are standing next to me.',
    subtitle: 'Golden Hour',
    orientation: 'portrait',
    objectPosition: 'center 22%',
  },
  {
    id: 'outdoor-walk',
    src: 'assets/photos/outdoor-walk-wide.webp',
    alt: 'Outdoor walk selfie with Khushi smiling in the background',
    caption: 'Even a few steps behind, you still light up the whole frame.',
    subtitle: 'Everyday Magic',
    orientation: 'landscape',
    objectPosition: 'center 32%',
  },
  {
    id: 'vintage-portrait',
    src: 'assets/photos/vintage-studio.webp',
    alt: 'Timeless retro studio portrait of us together',
    caption: 'In any era, in any lifetime—it would still be you.',
    subtitle: 'Timeless',
    orientation: 'portrait',
    objectPosition: 'center 22%',
  },
  {
    id: 'car-selfie',
    src: 'assets/photos/car-selfie-wide.webp',
    alt: 'Bright outdoor selfie together beside the car',
    caption: 'Ready for the road, smiling before the drive even begins.',
    subtitle: 'On The Move',
    orientation: 'landscape',
    objectPosition: 'center 25%',
  },
  {
    id: 'mirror-tradition',
    src: 'assets/photos/mirror-traditional.webp',
    alt: 'Mirror selfie in festive traditional attire',
    caption: 'A quiet pause in the mirror—my favourite kind of warmth.',
    subtitle: 'Together',
    orientation: 'portrait',
    objectPosition: 'center 28%',
  },
  {
    id: 'intimate-warmth',
    src: 'assets/photos/intimate-closeup.webp',
    alt: 'Soft close-up selfie with warm smiles',
    caption: 'The gentlest calm in the middle of a busy world.',
    subtitle: 'Close to Heart',
    orientation: 'portrait',
    objectPosition: 'center 24%',
  },
  {
    id: 'playful-expression',
    src: 'assets/photos/playful-scrunch.webp',
    alt: 'Playful close-up selfie with Khushi scrunching her nose',
    caption: 'The little expressions that make me fall for you all over again.',
    subtitle: 'Playful Spirit',
    orientation: 'portrait',
    objectPosition: 'center 22%',
  },
];
