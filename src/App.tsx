import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { WorkStudy } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { WorkModal } from './components/WorkModal';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import Lightfall from './components/Lightfall';
import { GalaxyBackground } from './components/GalaxyBackground';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedStudy, setSelectedStudy] = useState<WorkStudy | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-ink selection:bg-accent selection:text-white">
        <GalaxyBackground theme={theme} />
        <div className="film-grain" aria-hidden="true" />

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main className="relative z-10">
          <HeroSection theme={theme} />

          {/* Shared Lightfall WebGL2 Background spanning pages 2, 3, 4, and 5 */}
          <div className="relative overflow-hidden">
            <div
              className="absolute inset-0 z-0 pointer-events-none"
              aria-hidden="true"
            >
              <Lightfall
                colors={
                  theme === 'dark'
                    ? ['#FF3B30', '#FF7A18', '#FFB36B', '#FFFFFF']
                    : ['#C92A2A', '#E8590C', '#F76707']
                }
                backgroundColor={theme === 'dark' ? '#FF453A' : '#fed7aa'}
                speed={0.34}
                streakCount={3}
                streakWidth={0.95}
                twinkle={0.34}
                glow={1.45}
                backgroundGlow={0.2}
                headGlow={0.85}
                bloom={0.28}
                dpr={2}
                opacity={theme === 'dark' ? 0.82 : 0.62}
                lightMode={theme === 'light'}
                mouseInteraction
                holdToWarp
                intro
              />
            </div>

            <div className="relative z-10">
              <WorkSection onSelectStudy={setSelectedStudy} />
              <AboutSection />
              <ProcessSection theme={theme} />
              <ContactSection theme={theme} />
              <Footer />
            </div>
          </div>
        </main>

        <WorkModal
          study={selectedStudy}
          onClose={() => setSelectedStudy(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
