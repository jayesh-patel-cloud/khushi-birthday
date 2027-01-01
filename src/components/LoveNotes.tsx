import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, RotateCw } from 'lucide-react';
import { LOVE_NOTES } from '../data/messages';

export function LoveNotes() {
  const shouldReduceMotion = useReducedMotion();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="notes"
      className="relative overflow-hidden bg-gradient-to-b from-[#160D14] via-[#2B0C1C] to-[#160D14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
            LITTLE THINGS I LOVE ABOUT YOU
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-[#FFF7F0] sm:text-5xl">
            Things that make you, YOU.
          </h2>
          <p className="mt-4 text-sm text-[#FFF7F0]/65 sm:text-base">
            Tap any card to flip it open.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {LOVE_NOTES.map((note, idx) => {
            const isFlipped = !!flippedIds[note.id];

            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 200, damping: 24, delay: idx * 0.05 }}
                className="perspective-1200 h-[230px]"
              >
                <motion.button
                  type="button"
                  onClick={() => toggleCard(note.id)}
                  aria-expanded={isFlipped}
                  animate={{ rotateY: shouldReduceMotion ? 0 : isFlipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  className="preserve-3d relative h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A]"
                >
                  {/* Front Face */}
                  <div
                    style={{
                      transform: shouldReduceMotion ? 'none' : 'translateZ(1px)',
                    }}
                    className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#D8B47A]/20 bg-[#1F0D18]/85 p-6 shadow-[0_16px_44px_rgba(0,0,0,0.45)] transition-colors hover:border-[#E8A9B8]/50 sm:p-7 ${
                      shouldReduceMotion && isFlipped ? 'hidden' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm italic text-[#D8B47A] tabular-nums">
                        0{idx + 1}
                      </span>
                      <Sparkles className="h-4 w-4 text-[#E8A9B8]/70" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#FFF7F0]">
                        {note.title}
                      </h3>
                      <p className="mt-2.5 text-xs tracking-[0.16em] text-[#E8A9B8]/75">
                        {note.prompt}
                      </p>
                    </div>

                    <div className="h-px w-full bg-[#FFF7F0]/10" />
                  </div>

                  {/* Back Face (3D rotated 180deg) */}
                  <div
                    style={{
                      transform: shouldReduceMotion ? 'none' : 'rotateY(180deg) translateZ(1px)',
                    }}
                    className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#D8B47A]/55 bg-gradient-to-br from-[#310D20] to-[#1D0B16] p-6 shadow-[0_22px_55px_rgba(0,0,0,0.55)] sm:p-7 ${
                      shouldReduceMotion && !isFlipped ? 'hidden' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm italic text-[#D8B47A]">
                        {note.title}
                      </span>
                      <RotateCw className="h-3.5 w-3.5 text-[#D8B47A]/70" aria-hidden="true" />
                    </div>

                    <p className="text-sm leading-relaxed text-[#FFF7F0]/90 sm:text-[15px]">
                      {note.message}
                    </p>

                    <div className="h-px w-full bg-[#D8B47A]/40" />
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
