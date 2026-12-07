import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AudioProvider, useAudioPlayer } from './context/AudioContext';
import { CustomCursor } from './components/effects/CustomCursor';
import { WelcomeScreen } from './components/welcome/WelcomeScreen';
import { Navbar } from './components/layout/Navbar';
import { SectionDivider } from './components/layout/SectionDivider';
import { ScrollToTopButton } from './components/layout/ScrollToTopButton';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { RootsAndFamilySection } from './components/sections/RootsAndFamilySection';
import { PhotoGallerySection } from './components/sections/PhotoGallerySection';
import { VideosSection } from './components/sections/VideosSection';
import { LetterSection } from './components/sections/LetterSection';
import { MusicSection } from './components/sections/MusicSection';
import { MiniMusicPlayer } from './components/player/MiniMusicPlayer';

const PageContent: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const { selectTrack } = useAudioPlayer();

  const handleEnter = (withMusic: boolean) => {
    if (withMusic) {
      selectTrack(0, true);
    }
    setEntered(true);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="relative min-h-screen">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {!entered ? (
          <WelcomeScreen key="welcome" onEnter={handleEnter} />
        ) : (
          <motion.div
            key="main-site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
          >
            <Navbar />
            <main>
              <HeroSection />
              <SectionDivider variant={0} />
              <RootsAndFamilySection />
              <SectionDivider variant={1} />
              <PhotoGallerySection />
              <SectionDivider variant={2} />
              <VideosSection />
              <SectionDivider variant={3} />
              <LetterSection />
              <SectionDivider variant={4} />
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
        <PageContent />
      </AudioProvider>
    </MotionConfig>
  );
}

export default App;
