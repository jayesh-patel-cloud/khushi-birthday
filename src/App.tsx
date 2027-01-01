import { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { IntroScreen } from './components/IntroScreen';
import { HeroSection } from './components/HeroSection';
import { StoryTimeline } from './components/StoryTimeline';
import { PhotoGallery } from './components/PhotoGallery';
import { LoveNotes } from './components/LoveNotes';
import { LoveLetter } from './components/LoveLetter';
import { SurpriseSection } from './components/SurpriseSection';
import { FutureSection } from './components/FutureSection';
import { Navigation } from './components/Navigation';
import { MusicController } from './components/MusicController';
import { CursorGlow } from './components/CursorGlow';
import { useActiveSection } from './hooks/useActiveSection';
import { SITE_META } from './data/messages';

export function App() {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeSection = useActiveSection(entered);

  useEffect(() => {
    const audio = new Audio(SITE_META.audioSrc);
    audio.loop = true;
    audio.volume = 0.45;

    const handleCanPlay = () => setAudioAvailable(true);
    const handleError = () => {
      setAudioAvailable(false);
      setIsPlaying(false);
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const handleEnterWorld = useCallback(() => {
    setEntered(true);
    if (audioRef.current && audioAvailable) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [audioAvailable]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [audioAvailable, isPlaying]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#160D14] text-[#FFF7F0]">
        {/* Subtle editorial film grain */}
        <div aria-hidden="true" className="film-grain fixed inset-0 z-50" />

        <CursorGlow />

        <AnimatePresence mode="wait">
          {!entered ? (
            <IntroScreen key="intro" onEnter={handleEnterWorld} />
          ) : (
            <motion.div
              key="main-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Navigation activeSection={activeSection} />

              <main>
                <HeroSection />
                <StoryTimeline />
                <PhotoGallery />
                <LoveNotes />
                <LoveLetter />
                <SurpriseSection />
                <FutureSection />
              </main>

              <MusicController
                isPlaying={isPlaying}
                isAvailable={audioAvailable}
                onToggle={toggleMusic}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
