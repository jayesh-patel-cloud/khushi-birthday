export interface MemoryItem {
  id: string;
  chapter: string;
  dateLabel: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

/**
 * Editable relationship timeline moments.
 * Update dates, titles, and captions freely without touching component code.
 */
export const MEMORIES: MemoryItem[] = [
  {
    id: 'beginning',
    chapter: '01',
    dateLabel: 'The Beginning',
    title: 'Where everything felt timeless',
    caption:
      'Before I knew how much you would mean to me, I already knew you were someone rare. Every frame with you feels like a classic worth keeping forever.',
    image: 'assets/photos/vintage-studio.webp',
    imageAlt: 'Retro studio portrait of us together',
    objectPosition: 'center 22%',
  },
  {
    id: 'dressed-up',
    chapter: '02',
    dateLabel: 'Our Favourite Memories',
    title: 'Quiet moments, dressed in joy',
    caption:
      'My favourite place in the world is right next to you—sharing a quiet laugh in the mirror before stepping out together.',
    image: 'assets/photos/mirror-traditional.webp',
    imageAlt: 'Mirror selfie together in traditional outfits',
    objectPosition: 'center 28%',
  },
  {
    id: 'little-things',
    chapter: '03',
    dateLabel: 'The Little Things',
    title: 'Just you, close and candid',
    caption:
      'No grand occasion needed—just a warm room, your soft smile, and the comfort of having you right beside me.',
    image: 'assets/photos/intimate-closeup.webp',
    imageAlt: 'Warm close-up selfie of us smiling together',
    objectPosition: 'center 25%',
  },
  {
    id: 'unforgettable',
    chapter: '04',
    dateLabel: 'Unforgettable Days',
    title: 'Sunlight, laughter, and silly faces',
    caption:
      'You turn ordinary afternoons into my favourite memories—whether we are out on a walk or making each other laugh for no reason at all.',
    image: 'assets/photos/playful-scrunch.webp',
    imageAlt: 'Playful close-up selfie with a cute expression',
    objectPosition: 'center 22%',
  },
  {
    id: 'dreams-ahead',
    chapter: '05',
    dateLabel: 'The Dreams Ahead',
    title: 'Walking into golden hour together',
    caption:
      'Here is to every sunrise, every trip, and every ordinary Tuesday still waiting for us—hand in hand, always.',
    image: 'assets/photos/temple-golden-hour.webp',
    imageAlt: 'Golden hour couple portrait at a stone temple',
    objectPosition: 'center 22%',
  },
];
