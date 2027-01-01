export interface LoveNote {
  id: string;
  title: string;
  prompt: string;
  message: string;
}

export const SITE_META = {
  recipientName: 'Khushi',
  birthdayLabel: 'A Celebration of You',
  heroImage: 'assets/photos/waterfall-portrait.webp',
  heroImageAlt: 'Khushi smiling over her shoulder beside a waterfall',
  futureImage: 'assets/photos/temple-golden-hour.webp',
  futureImageAlt: 'Golden-hour portrait of us together',
  introTextureImage: 'assets/photos/pink-peace-portrait.webp',
  audioSrc: 'assets/audio/birthday-song.mp3',
};

export const LOVE_NOTES: LoveNote[] = [
  {
    id: 'smile',
    title: 'Your Smile',
    prompt: 'Tap to reveal',
    message:
      'It is the first thing that disarms every worry in my day—effortless, warm, and brighter than anything else in the room.',
  },
  {
    id: 'laugh',
    title: 'The Way You Laugh',
    prompt: 'Tap to reveal',
    message:
      'Unfiltered, contagious, and my favourite sound in the entire world. Making you laugh is still my proudest daily mission.',
  },
  {
    id: 'heart',
    title: 'Your Beautiful Heart',
    prompt: 'Tap to reveal',
    message:
      'You care deeply, love gently, and make everyone around you feel seen—especially me, in a hundred quiet ways.',
  },
  {
    id: 'expressions',
    title: 'Your Little Expressions',
    prompt: 'Tap to reveal',
    message:
      'From the playful nose scrunch to the way your eyes light up over small surprises—every tiny detail of you is unforgettable.',
  },
  {
    id: 'happiness',
    title: 'The Happiness You Bring',
    prompt: 'Tap to reveal',
    message:
      'Ordinary errands, late talks, quiet evenings—somehow everything turns golden simply because you are there.',
  },
  {
    id: 'simply-you',
    title: 'Simply Being You',
    prompt: 'Tap to reveal',
    message:
      'You never have to try to be extraordinary. Just being exactly who you are is the greatest gift in my life.',
  },
];

export const OPEN_LETTER = {
  heading: 'A letter, just for you.',
  salutation: 'Dear Khushi,',
  paragraphs: [
    "I don't know if words will ever be enough to describe how special you are to me.",
    "You make ordinary moments feel extraordinary, and somehow, even the simplest days become beautiful when you're part of them.",
    'Today, I just want you to know how deeply appreciated, loved and cherished you are.',
    'I hope this new chapter brings you endless happiness, beautiful surprises, and everything your heart wishes for.',
    'Keep smiling, keep shining, and never forget how special you are.',
  ],
  closingLine: 'Happy Birthday, my Khushi.',
  signOff: 'With all my love ❤️',
};

export const SURPRISE_CONTENT = {
  heading: "Wait... there's one more thing.",
  instruction: 'Tap the gift box to open your birthday wish',
  revealedTitle: 'To My Forever Person',
  revealedMessage:
    'May this year wrap you in every joy you so effortlessly give to others. No matter how many birthdays come and go, I cannot wait to celebrate every single one right beside you.',
  revealedSubtext: 'Happy Birthday, Khushi — today and always.',
};
