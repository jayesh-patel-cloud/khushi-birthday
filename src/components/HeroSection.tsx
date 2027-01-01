import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SITE_META } from '../data/messages';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const imageY = useTransform(smoothProgress, [0, 1], ['0%', '16%']);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.09]);
  const textY = useTransform(smoothProgress, [0, 1], ['0%', '26%']);
  const textOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.15]);

  const scrollToStory = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-[#160D14] pb-16 pt-28 sm:items-center sm:pb-20 sm:pt-32"
    >
      {/* Full-bleed campaign photograph with physical scroll parallax */}
      <motion.div
        style={{
          y: shouldReduceMotion ? 0 : imageY,
          scale: shouldReduceMotion ? 1 : imageScale,
        }}
        initial={{ scale: shouldReduceMotion ? 1 : 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={SITE_META.heroImage}
          alt={SITE_META.heroImageAlt}
          decoding="async"
          className="h-full w-full object-cover object-[center_35%] sm:object-[60%_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#160D14] via-[#160D14]/45 to-[#160D14]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#160D14]/85 via-[#310D20]/35 to-transparent" />
      </motion.div>

      {/* Subtle decorative champagne orbit */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute -right-24 top-20 z-10 hidden h-80 w-80 rounded-full border border-[#D8B47A]/15 sm:block"
        />
      )}

      {/* Campaign Typography Overlay */}
      <motion.div
        style={{
          y: shouldReduceMotion ? 0 : textY,
          opacity: shouldReduceMotion ? 1 : textOpacity,
        }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26, delay: 0.15 }}
            className="liquid-glass mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8B47A]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.18em] text-[#D8B47A]">
              {SITE_META.birthdayLabel}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 24, delay: 0.28 }}
            className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#FFF7F0] sm:text-6xl md:text-7xl"
          >
            Today, the universe celebrates{' '}
            <span className="italic text-[#E8A9B8]">YOU.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 24, delay: 0.44 }}
            className="mt-5 max-w-md text-base leading-relaxed text-[#FFF7F0]/80 sm:text-lg"
          >
            Every frame, every laugh, and every quiet moment we share—gathered in one place for the woman who means everything to me.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8 sm:mt-10"
          >
            <button
              type="button"
              onClick={scrollToStory}
              className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#D8B47A] transition-colors hover:text-[#FFF7F0] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A]"
            >
              <span>BEGIN OUR STORY</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
