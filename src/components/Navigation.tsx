import { motion, useScroll, useSpring } from 'framer-motion';
import { SECTIONS } from '../hooks/useActiveSection';

interface NavigationProps {
  activeSection: string;
}

export function Navigation({ activeSection }: NavigationProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeLabel =
    SECTIONS.find((s) => s.id === activeSection)?.label ?? 'Celebration';

  return (
    <>
      {/* Top hairline progress indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#681C38] via-[#E8A9B8] to-[#D8B47A]"
        style={{ scaleX }}
      />

      {/* Liquid Glass Floating Header */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3.5 sm:px-10 sm:py-5">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="liquid-glass pointer-events-auto cursor-pointer rounded-full px-4 py-2 font-serif text-sm tracking-[0.22em] text-[#FFF7F0] transition-transform active:scale-[0.97] hover:text-[#D8B47A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A] sm:text-base"
        >
          KHUSHI
        </button>

        <motion.div
          key={activeLabel}
          initial={{ opacity: 0.6, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="liquid-glass pointer-events-none rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.18em] text-[#D8B47A] sm:text-[11px]"
        >
          {activeLabel}
        </motion.div>
      </header>

      {/* Desktop side dot navigation with layoutId active ring */}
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
              className="group flex cursor-pointer items-center gap-3 py-0.5 focus-visible:outline-none"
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
              <span className="relative flex h-3 w-3 items-center justify-center">
                {isActive && (
                  <motion.span
                    layoutId="nav-active-ring"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className="absolute inset-0 rounded-full border border-[#D8B47A]/60 bg-[#D8B47A]/20"
                  />
                )}
                <span
                  className={`block rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'h-1.5 w-1.5 bg-[#D8B47A]'
                      : 'h-1.5 w-1.5 bg-[#FFF7F0]/35 group-hover:bg-[#E8A9B8]'
                  }`}
                />
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
