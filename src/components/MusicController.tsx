import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MusicControllerProps {
  isPlaying: boolean;
  isAvailable: boolean;
  onToggle: () => void;
}

export function MusicController({
  isPlaying,
  isAvailable,
  onToggle,
}: MusicControllerProps) {
  return (
    <div className="fixed bottom-5 right-5 z-40 pb-safe sm:bottom-7 sm:right-7">
      <motion.button
        type="button"
        onClick={onToggle}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.35 }}
        whileTap={{ scale: 0.95 }}
        aria-label={
          !isAvailable
            ? 'Background music unavailable'
            : isPlaying
              ? 'Mute background music'
              : 'Play background music'
        }
        title={
          !isAvailable
            ? 'Add public/assets/audio/birthday-song.mp3 to enable music'
            : isPlaying
              ? 'Pause music'
              : 'Play music'
        }
        className="liquid-glass group flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-medium tracking-wide text-[#FFF7F0] transition-colors hover:border-[#D8B47A]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B47A]"
      >
        <span className="relative flex h-5 w-5 items-center justify-center text-[#D8B47A]">
          <AnimatePresence mode="wait" initial={false}>
            {!isAvailable ? (
              <motion.span
                key="unavailable"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.65 }}
                exit={{ scale: 0.8, opacity: 0 }}
              >
                <Music className="h-4 w-4" />
              </motion.span>
            ) : isPlaying ? (
              <motion.span
                key="playing"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
              >
                <Volume2 className="h-4 w-4" />
              </motion.span>
            ) : (
              <motion.span
                key="muted"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.85 }}
                exit={{ scale: 0.8, opacity: 0 }}
              >
                <VolumeX className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>

        <span className="hidden sm:inline text-[#FFF7F0]/90">
          {!isAvailable
            ? 'Music Optional'
            : isPlaying
              ? 'Sound On'
              : 'Sound Off'}
        </span>

        {isPlaying && isAvailable && (
          <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
            <span className="h-2 w-0.5 animate-[pulse_0.9s_ease-in-out_infinite] rounded-full bg-[#D8B47A]" />
            <span className="h-3 w-0.5 animate-[pulse_1.2s_ease-in-out_infinite_0.2s] rounded-full bg-[#E8A9B8]" />
            <span className="h-1.5 w-0.5 animate-[pulse_1.0s_ease-in-out_infinite_0.4s] rounded-full bg-[#D8B47A]" />
          </span>
        )}
      </motion.button>
    </div>
  );
}
