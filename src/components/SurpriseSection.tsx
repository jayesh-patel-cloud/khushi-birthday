import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Sparkles } from 'lucide-react';
import { SURPRISE_CONTENT } from '../data/messages';

export function SurpriseSection() {
  const [opened, setOpened] = useState(false);
  const [lidHinged, setLidHinged] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 95}%`,
        delay: (i % 5) * 0.45,
        duration: 5.5 + (i % 4) * 1.2,
        rotate: (i % 2 === 0 ? 1 : -1) * (40 + (i % 5) * 20),
      })),
    []
  );

  const handleOpenGift = () => {
    if (lidHinged || opened) return;
    setLidHinged(true);

    if (!shouldReduceMotion) {
      const colors = ['#D8B47A', '#E8A9B8', '#FFF7F0', '#681C38'];
      window.setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors,
        });
      }, 220);
    }

    window.setTimeout(() => {
      setOpened(true);
    }, shouldReduceMotion ? 0 : 480);
  };

  return (
    <section
      id="surprise"
      className="relative flex min-h-[82dvh] items-center justify-center overflow-hidden bg-gradient-to-b from-[#160D14] via-[#310D20] to-[#160D14] px-6 py-24 sm:py-32"
    >
      {/* Floating petals after gift is opened */}
      {opened && !shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {petals.map((petal) => (
            <motion.span
              key={petal.id}
              initial={{ y: -30, opacity: 0, rotate: 0 }}
              animate={{
                y: ['0vh', '90vh'],
                opacity: [0, 0.75, 0],
                rotate: petal.rotate,
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ left: petal.left }}
              className="absolute top-0 h-3 w-2 rounded-full bg-gradient-to-b from-[#E8A9B8] to-[#681C38]/80 blur-[0.3px]"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
            A LITTLE SURPRISE
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-[#FFF7F0] sm:text-5xl">
            {SURPRISE_CONTENT.heading}
          </h2>
        </motion.div>

        <div className="perspective-1200 mt-14">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="closed-gift"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="flex flex-col items-center"
              >
                {/* 3D Constructed Hinged Gift Box */}
                <motion.button
                  type="button"
                  onClick={handleOpenGift}
                  aria-label="Open birthday gift box"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -4 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className="preserve-3d group relative h-44 w-44 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A] sm:h-48 sm:w-48"
                >
                  {/* Golden glow radiating when lid hinges open */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: lidHinged ? 1 : 0.2, scale: lidHinged ? 1.35 : 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-4 rounded-full bg-[#D8B47A]/35 blur-2xl"
                  />

                  {/* 3D Hinged Lid */}
                  <motion.div
                    animate={
                      lidHinged && !shouldReduceMotion
                        ? { rotateX: -125, y: -22, opacity: 0.2 }
                        : { rotateX: 0, y: 0, opacity: 1 }
                    }
                    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                    style={{ transformOrigin: 'top center' }}
                    className="preserve-3d absolute -inset-x-2 -top-3 z-20 h-11 rounded-xl border border-[#D8B47A]/60 bg-gradient-to-b from-[#7B2243] to-[#56142C] shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-1/2 w-3.5 -translate-x-1/2 bg-[#D8B47A]/45"
                    />
                  </motion.div>

                  {/* Box Body */}
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#D8B47A]/45 bg-gradient-to-br from-[#681C38] to-[#310D20] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-1/2 w-3.5 -translate-x-1/2 bg-[#D8B47A]/35"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 bg-[#D8B47A]/35"
                    />
                    <Gift className="relative z-10 h-14 w-14 text-[#D8B47A] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                </motion.button>

                <p className="mt-7 text-sm tracking-wide text-[#E8A9B8]/85">
                  {SURPRISE_CONTENT.instruction}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="opened-gift"
                initial={{ opacity: 0, y: 28, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                className="liquid-glass rounded-3xl px-7 py-10 sm:px-12 sm:py-12"
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#D8B47A]/40 bg-[#310D20] text-[#D8B47A]">
                  <Sparkles className="h-5 w-5" />
                </div>

                <h3 className="font-serif text-3xl font-medium text-[#D8B47A] sm:text-4xl">
                  {SURPRISE_CONTENT.revealedTitle}
                </h3>

                <p className="mt-5 text-base leading-relaxed text-[#FFF7F0]/90 sm:text-lg">
                  {SURPRISE_CONTENT.revealedMessage}
                </p>

                <p className="mt-6 font-serif text-xl italic text-[#E8A9B8]">
                  {SURPRISE_CONTENT.revealedSubtext}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
