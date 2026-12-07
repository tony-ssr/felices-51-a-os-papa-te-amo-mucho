import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AudioProvider, useAudioPlayer } from './context/AudioContext';
import { LightboxProvider } from './context/LightboxContext';
import { SeasonalLeafCursor } from './components/effects/SeasonalLeafCursor';
import { NatureAmbientLayer } from './components/effects/NatureAmbientLayer';
import { FloatingCompanions } from './components/effects/FloatingCompanions';
import { WelcomeScreen } from './components/welcome/WelcomeScreen';
import { Navbar } from './components/layout/Navbar';
import { SectionDivider } from './components/layout/SectionDivider';
import { ScrollToTopButton } from './components/layout/ScrollToTopButton';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { RootsAndFamilySection } from './components/sections/RootsAndFamilySection';
import { PhotoGallerySection } from './components/sections/PhotoGallerySection';
import { VideosSection } from './components/sections/VideosSection';
import { ReasonsSection } from './components/sections/ReasonsSection';
import { LetterSection } from './components/sections/LetterSection';
import { MusicSection } from './components/sections/MusicSection';
import { MiniMusicPlayer } from './components/player/MiniMusicPlayer';
import type { SeasonMode } from './types';

const SEASONS_ORDER: SeasonMode[] = ['primavera', 'verano', 'otono', 'invierno'];

const PageContent: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const [season, setSeason] = useState<SeasonMode>('primavera');
  const [manualSeason, setManualSeason] = useState(false);
  const [showCompanions, setShowCompanions] = useState(true);
  const { selectTrack } = useAudioPlayer();

  // Cambia suavemente de estación automáticamente mientras recorres la página (si no fijaste una manual)
  useEffect(() => {
    if (manualSeason) return;
    const id = window.setInterval(() => {
      setSeason((prev) => {
        const nextIdx = (SEASONS_ORDER.indexOf(prev) + 1) % SEASONS_ORDER.length;
        return SEASONS_ORDER[nextIdx];
      });
    }, 16000);
    return () => window.clearInterval(id);
  }, [manualSeason]);

  const handleCycleSeason = () => {
    setManualSeason(true);
    setSeason((prev) => {
      const nextIdx = (SEASONS_ORDER.indexOf(prev) + 1) % SEASONS_ORDER.length;
      return SEASONS_ORDER[nextIdx];
    });
  };

  const handleEnter = (withMusic: boolean) => {
    if (withMusic) {
      selectTrack(0, true);
    }
    setEntered(true);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="relative min-h-screen bg-[#FFFDF5] text-[#4E2F18]">
      <NatureAmbientLayer season={season} />
      <SeasonalLeafCursor season={season} />

      <AnimatePresence mode="wait">
        {!entered ? (
          <WelcomeScreen key="welcome" onEnter={handleEnter} />
        ) : (
          <motion.div
            key="main-site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <Navbar
              season={season}
              onCycleSeason={handleCycleSeason}
              showCompanions={showCompanions}
              onToggleCompanions={() => setShowCompanions((v) => !v)}
            />
            <FloatingCompanions visible={showCompanions} />
            <main>
              <HeroSection />
              <SectionDivider variant={0} />
              <RootsAndFamilySection />
              <SectionDivider variant={1} />
              <PhotoGallerySection />
              <SectionDivider variant={2} />
              <VideosSection />
              <SectionDivider variant={3} />
              <ReasonsSection />
              <SectionDivider variant={4} />
              <LetterSection />
              <SectionDivider variant={0} />
              <MusicSection />
            </main>
            <Footer
              onReplayWelcome={() => {
                setEntered(false);
                window.scrollTo({ top: 0 });
              }}
            />
            <MiniMusicPlayer />
            <ScrollToTopButton />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <LightboxProvider>
          <PageContent />
        </LightboxProvider>
      </AudioProvider>
    </MotionConfig>
  );
}

export default App;
