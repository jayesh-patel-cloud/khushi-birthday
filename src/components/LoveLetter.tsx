import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { OPEN_LETTER } from '../data/messages';

export function LoveLetter() {
  const shouldReduceMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);

  const totalSteps = OPEN_LETTER.paragraphs.length + 2;

  useEffect(() => {
    if (!hasEntered) return;
    if (shouldReduceMotion) {
      setVisibleCount(totalSteps);
      return;
    }

    if (visibleCount >= totalSteps) return;

    const timer = window.setTimeout(
      () => {
        setVisibleCount((c) => Math.min(c + 1, totalSteps));
      },
      visibleCount === 0 ? 300 : 850
    );

    return () => window.clearTimeout(timer);
  }, [hasEntered, visibleCount, totalSteps, shouldReduceMotion]);

  const revealAll = () => setVisibleCount(totalSteps);

  return (
    <section
      id="letter"
      className="perspective-1200 relative bg-[#160D14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          onViewportEnter={() => setHasEntered(true)}
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          className="mb-12 text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
            AN OPEN LETTER
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-[#FFF7F0] sm:text-5xl">
            {OPEN_LETTER.heading}
          </h2>
        </motion.div>

        {/* Warm Ivory Paper Surface with 3D Entrance */}
        <motion.div
          initial={{
            opacity: 0,
            y: 28,
            rotateX: shouldReduceMotion ? 0 : 7,
          }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          onViewportEnter={() => setHasEntered(true)}
          transition={{ type: 'spring', stiffness: 170, damping: 24 }}
          className="preserve-3d relative overflow-hidden rounded-2xl border border-[#D8B47A]/35 bg-[#FFF7F0] px-7 py-10 text-[#310D20] shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:px-14 sm:py-14"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#681C38] via-[#D8B47A] to-[#681C38]"
          />

          <div className="space-y-6 font-serif text-lg leading-relaxed text-[#310D20]/90 sm:text-xl sm:leading-[1.8]">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: visibleCount >= 1 ? 1 : 0,
                y: visibleCount >= 1 ? 0 : 8,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              className="text-2xl font-semibold text-[#681C38] sm:text-3xl"
            >
              {OPEN_LETTER.salutation}
            </motion.p>

            {OPEN_LETTER.paragraphs.map((paragraph, index) => {
              const isShown = visibleCount >= index + 2;
              return (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: isShown ? 1 : 0,
                    y: isShown ? 0 : 8,
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 26 }}
                >
                  {paragraph}
                </motion.p>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: visibleCount >= totalSteps ? 1 : 0,
                y: visibleCount >= totalSteps ? 0 : 8,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 26 }}
              className="pt-4"
            >
              <p className="text-xl font-semibold text-[#681C38] sm:text-2xl">
                {OPEN_LETTER.closingLine}
              </p>
              <p className="mt-2 font-script text-3xl text-[#310D20] sm:text-4xl">
                {OPEN_LETTER.signOff}
              </p>
            </motion.div>
          </div>

          {visibleCount < totalSteps && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={revealAll}
                className="min-h-[40px] cursor-pointer text-xs font-medium tracking-[0.14em] text-[#681C38]/80 underline-offset-4 hover:text-[#681C38] hover:underline"
              >
                Reveal full letter
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
