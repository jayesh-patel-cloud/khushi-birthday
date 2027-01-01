import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_META } from '../data/messages';

interface IntroScreenProps {
  onEnter: () => void;
}

export function IntroScreen({ onEnter }: IntroScreenProps) {
  const shouldReduceMotion = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 96}%`,
        top: `${(i * 23 + 11) % 92}%`,
        size: (i % 3) + 2,
        duration: 6 + (i % 5) * 1.6,
        delay: (i % 4) * 0.6,
      })),
    []
  );

  return (
    <motion.section
      aria-label="Introduction"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.03 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#160D14] px-6 py-12 text-center"
    >
      {/* Slowly appearing blurred personal photo texture */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.16, scale: 1 }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={SITE_META.introTextureImage}
          alt=""
          className="h-full w-full object-cover object-top blur-2xl saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#160D14]/85 via-[#310D20]/70 to-[#160D14]" />
      </motion.div>

      {/* Atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(104,28,56,0.65) 0%, rgba(49,13,32,0.3) 50%, transparent 75%)',
        }}
      />

      {/* Subtle floating light particles */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-[#D8B47A]/40"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [-10, -34, -10],
                opacity: [0.15, 0.65, 0.15],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Main editorial typography */}
      <div className="relative z-10 max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-2xl font-normal leading-relaxed tracking-wide text-[#FFF7F0]/90 sm:text-3xl md:text-4xl"
        >
          Some people make the world beautiful.
          <br />
          <span className="text-[#E8A9B8]">You make mine.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10"
        >
          <h1 className="font-serif text-4xl font-medium tracking-tight text-[#FFF7F0] sm:text-5xl md:text-6xl">
            Happy Birthday, <span className="italic text-[#D8B47A]">Khushi</span> ❤️
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-14"
        >
          <button
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#D8B47A]/55 bg-[#310D20]/70 px-8 py-4 text-sm font-medium tracking-[0.14em] text-[#FFF7F0] shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 hover:border-[#D8B47A] hover:bg-[#681C38]/80 hover:shadow-[0_16px_48px_rgba(216,180,122,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A]"
          >
            <span>Enter Your Little World</span>
            <span
              aria-hidden="true"
              className="text-[#D8B47A] transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>

          <p className="mt-4 text-xs tracking-wider text-[#E8A9B8]/60">
            A little world made just for you
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
