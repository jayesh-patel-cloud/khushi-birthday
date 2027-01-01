import { useEffect, useState } from 'react';

export interface SectionInfo {
  id: string;
  label: string;
}

export const SECTIONS: SectionInfo[] = [
  { id: 'hero', label: 'Celebration' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'notes', label: 'Little Things' },
  { id: 'letter', label: 'Open Letter' },
  { id: 'surprise', label: 'Surprise' },
  { id: 'future', label: 'Our Future' },
];

export function useActiveSection(enabled: boolean): string {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    if (!enabled) return;

    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return activeId;
}
