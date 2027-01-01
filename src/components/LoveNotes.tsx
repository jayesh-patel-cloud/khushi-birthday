import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { LOVE_NOTES } from '../data/messages';

export function LoveNotes() {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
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
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
            LITTLE THINGS I LOVE ABOUT YOU
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#FFF7F0] sm:text-5xl">
            Things that make you, YOU.
          </h2>
          <p className="mt-4 text-sm text-[#FFF7F0]/65 sm:text-base">
            Click or tap any card to unfold a little note.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {LOVE_NOTES.map((note, idx) => {
            const isOpen = !!revealedIds[note.id];

            return (
              <motion.button
                key={note.id}
                type="button"
                onClick={() => toggleCard(note.id)}
                aria-expanded={isOpen}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`group relative flex min-h-[220px] flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A] ${
                  isOpen
                    ? 'border-[#D8B47A]/60 bg-[#310D20]/90 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                    : 'border-[#D8B47A]/20 bg-[#1F0D18]/80 hover:border-[#E8A9B8]/50 hover:bg-[#310D20]/55'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm italic text-[#D8B47A]">
                    0{idx + 1}
                  </span>
                  <Sparkles
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-45 text-[#D8B47A]'
                        : 'text-[#E8A9B8]/60 group-hover:scale-110'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="my-4">
                  <h3 className="font-serif text-2xl font-medium text-[#FFF7F0]">
                    {note.title}
                  </h3>

                  <AnimatePresence mode="wait" initial={false}>
                    {isOpen ? (
                      <motion.p
                        key="message"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 text-sm leading-relaxed text-[#FFF7F0]/85 sm:text-[15px]"
                      >
                        {note.message}
                      </motion.p>
                    ) : (
                      <motion.p
                        key="prompt"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-3 text-xs tracking-[0.16em] text-[#E8A9B8]/70"
                      >
                        {note.prompt}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div
                  className={`h-px w-full transition-colors duration-300 ${
                    isOpen ? 'bg-[#D8B47A]/45' : 'bg-[#FFF7F0]/10'
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
