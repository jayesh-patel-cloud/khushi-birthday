# KHUSHI — "A Little World Made Just for You" Design Spec

## Overview
An intimate, cinematic, editorial single-page birthday experience dedicated to Khushi, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Visual System
- **Palette:**
  - Deep background: `#160D14`
  - Deep wine: `#310D20`
  - Burgundy: `#681C38`
  - Romantic blush: `#E8A9B8`
  - Warm ivory: `#FFF7F0`
  - Champagne gold: `#D8B47A`
- **Typography:**
  - Display / Editorial Serif: `Cormorant Garamond`
  - Body / UI Sans: `DM Sans`
  - Script Accent (sparingly for signature/monogram): `Great Vibes`

## Photo Casting (`public/assets/photos/`)
All 9 original photographs are copied to `public/assets/photos/` with semantic filenames and preserved aspect ratios:
1. `waterfall-portrait.jpg` (`10.54.14 AM.jpeg`) — Scene 02 Hero & Gallery
2. `temple-golden-hour.jpg` (`10.56.49 AM.jpeg`) — Scene 08 Future Finale & Gallery
3. `vintage-studio.jpg` (`10.55.55 AM.jpeg`) — Scene 03 Story Timeline & Gallery
4. `mirror-traditional.jpg` (`10.53.13 AM.jpeg`) — Scene 03 Story Timeline & Gallery
5. `intimate-closeup.jpg` (`10.55.15 AM.jpeg`) — Scene 03 Story Timeline & Gallery
6. `pink-peace-portrait.jpg` (`10.56.26 AM.jpeg`) — Scene 04 Gallery & Intro texture
7. `playful-scrunch.jpg` (`10.55.24 AM.jpeg`) — Scene 04 Gallery & Scene 03 Story
8. `outdoor-walk-wide.jpg` (`10.56.10 AM.jpeg`) — Scene 04 Gallery (landscape)
9. `car-selfie-wide.jpg` (`10.56.16 AM.jpeg`) — Scene 04 Gallery (landscape)

## 8-Scene Narrative Architecture
1. **IntroScreen:** Full-screen atmospheric `#160D14` opening, subtle floating particles, soft blurred photo texture, animated reveal ("Some people make the world beautiful. You make mine." -> "Happy Birthday, Khushi ❤️"), and `"Enter Your Little World →"` CTA.
2. **HeroSection:** Full-bleed waterfall portrait (`object-cover object-top`), subtle parallax, campaign typography ("Today, the universe celebrates YOU."), floating birthday label.
3. **StoryTimeline:** Interactive relationship timeline ("Every beautiful story has its moments...") with 5 milestone cards, editable dates/captions, and viewport reveal.
4. **PhotoGallery:** Asymmetric editorial masonry showcasing all 9 photos in their natural aspect ratios + immersive lightbox (prev/next, keyboard Escape/ArrowLeft/ArrowRight, mobile swipe, captions).
5. **LoveNotes:** Interactive flip/reveal cards ("Things that make you, YOU.").
6. **LoveLetter:** Warm ivory `#FFF7F0` paper surface ("A letter, just for you.") with progressive reveal animation.
7. **SurpriseSection:** Interactive animated gift box ("Wait... there's one more thing.") that opens to reveal a celebratory message, floating petals, and subtle confetti.
8. **FutureSection:** Golden-hour finale ("To all the beautiful moments still waiting for us...") ending with "Happy Birthday, Khushi. ❤️".

## Audio & Navigation
- **MusicController:** User-initiated only, persistent mute/unmute toggle, points to `/assets/audio/birthday-song.mp3` with graceful fallback when no file is provided (no unexpected synthesized audio).
- **Navigation:** Subtle scroll progress bar and minimal section indicator.
- **Accessibility:** `prefers-reduced-motion` respected, keyboard-navigable lightbox and cards, safe-area insets on mobile.
