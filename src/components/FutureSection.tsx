import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/messages';

export function FutureSection() {
  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="future"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#160D14] py-24 sm:py-32"
    >
      {/* Dreamy Golden-Hour Background Portrait */}
      <div className="absolute inset-0 z-0">
        <img
          src={SITE_META.futureImage}
          alt={SITE_META.futureImageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-[center_22%] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#160D14] via-[#160D14]/70 to-[#160D14]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
            OUR FUTURE
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#FFF7F0] sm:text-5xl">
            To all the beautiful moments still waiting for us...
          </h2>

          <div className="mt-10 space-y-2.5 font-serif text-xl text-[#E8A9B8] sm:text-2xl">
            <p>More memories.</p>
            <p>More laughter.</p>
            <p>More adventures.</p>
            <p>More reasons to smile.</p>
          </div>

          <p className="mt-8 text-base tracking-wide text-[#FFF7F0]/85 sm:text-lg">
            And a lifetime of little moments together.
          </p>

          <div className="mx-auto my-10 h-px w-20 bg-gradient-to-r from-transparent via-[#D8B47A]/60 to-transparent" />

          <p className="font-serif text-4xl font-medium text-[#FFF7F0] sm:text-5xl">
            Happy Birthday, <span className="italic text-[#D8B47A]">Khushi.</span> ❤️
          </p>

          <div className="mt-14">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B47A]/35 bg-[#160D14]/70 px-6 py-3 text-xs font-medium tracking-[0.18em] text-[#D8B47A] backdrop-blur-md transition-colors hover:border-[#D8B47A] hover:bg-[#310D20]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>BACK TO THE BEGINNING</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
