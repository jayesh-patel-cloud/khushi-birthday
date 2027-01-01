import { motion, useScroll, useSpring } from 'framer-motion';
import { SECTIONS } from '../hooks/useActiveSection';

interface NavigationProps {
  activeSection: string;
}

export function Navigation({ activeSection }: NavigationProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top editorial reading progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#681C38] via-[#E8A9B8] to-[#D8B47A]"
        style={{ scaleX }}
      />

      {/* Minimal top header mark */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-4 sm:px-10 sm:py-6">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="pointer-events-auto font-serif text-lg tracking-[0.22em] text-[#FFF7F0]/90 transition-colors hover:text-[#D8B47A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A]"
        >
          KHUSHI
        </button>

        <span className="pointer-events-none inline-block rounded-full border border-[#D8B47A]/25 bg-[#160D14]/65 px-3 py-1 text-[10px] tracking-[0.16em] text-[#D8B47A] backdrop-blur-md sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
          {SECTIONS.find((s) => s.id === activeSection)?.label ?? 'Celebration'}
        </span>
      </header>

      {/* Desktop side dot navigation */}
      <nav
        aria-label="Scene navigation"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
      >
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-3 py-0.5 focus-visible:outline-none"
            >
              <span
                className={`text-xs tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 opacity-100 text-[#D8B47A]'
                    : 'translate-x-2 opacity-0 text-[#FFF7F0]/70 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {section.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#D8B47A] ring-4 ring-[#D8B47A]/20'
                    : 'h-1.5 w-1.5 bg-[#FFF7F0]/35 group-hover:bg-[#E8A9B8]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
