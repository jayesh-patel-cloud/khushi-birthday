import { motion, useReducedMotion } from 'framer-motion';
import { MEMORIES } from '../data/memories';

export function StoryTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-gradient-to-b from-[#160D14] via-[#220B18] to-[#160D14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
            CHAPTERS OF US
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#FFF7F0] sm:text-5xl">
            Every beautiful story has its moments...
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#D8B47A]/60 to-transparent" />
        </motion.div>

        {/* Timeline Cards */}
        <div className="relative mt-16 space-y-16 sm:mt-24 sm:space-y-24">
          {/* Vertical center spine on desktop */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D8B47A]/25 to-transparent md:block"
          />

          {MEMORIES.map((memory, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.article
                key={memory.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 28,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                {/* Timeline node on desktop */}
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 z-10 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#D8B47A] bg-[#160D14] shadow-[0_0_16px_rgba(216,180,122,0.5)] md:block"
                />

                {/* Photograph */}
                <div className={isEven ? 'md:order-1' : 'md:order-2'}>
                  <div className="group relative overflow-hidden rounded-2xl border border-[#D8B47A]/20 bg-[#310D20]/40 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                    <div className="overflow-hidden rounded-xl aspect-[4/5] sm:aspect-[4/4.5]">
                      <img
                        src={memory.image}
                        alt={memory.imageAlt}
                        loading="lazy"
                        style={{ objectPosition: memory.objectPosition ?? 'center 25%' }}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>

                {/* Narrative Copy */}
                <div
                  className={`${
                    isEven ? 'md:order-2 md:pl-6' : 'md:order-1 md:pr-6 md:text-right'
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-2.5 text-xs tracking-[0.2em] text-[#D8B47A] ${
                      !isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    <span className="font-serif text-sm italic">{memory.chapter}</span>
                    <span className="h-px w-6 bg-[#D8B47A]/40" aria-hidden="true" />
                    <span>{memory.dateLabel}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#FFF7F0] sm:text-4xl">
                    {memory.title}
                  </h3>

                  <p
                    className={`mt-4 max-w-md text-base leading-relaxed text-[#FFF7F0]/75 ${
                      !isEven ? 'md:ml-auto' : ''
                    }`}
                  >
                    {memory.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
