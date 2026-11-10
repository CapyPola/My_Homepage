import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTheme } from './types';
import ThemeSwitcher from './components/ThemeSwitcher';
import DeskTheme from './components/themes/DeskTheme';
import LandingTheme from './components/themes/LandingTheme';

export default function App() {
  const [theme, setTheme] = useState<AppTheme>(() => {
    const themes: AppTheme[] = ['desk', 'landing'];
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('capypola_theme');
      } catch {
        // ignore
      }
      const randomTheme = themes[Math.floor(Math.random() * themes.length)];
      return randomTheme;
    }
    return 'desk';
  });
  const [isSubpageOpen, setIsSubpageOpen] = useState(false);

  const handleThemeChange = (newTheme: AppTheme) => {
    setTheme(newTheme);
  };

  const renderTheme = () => {
    switch (theme) {
      case 'desk':
        return <DeskTheme key="desk" onSubpageToggle={setIsSubpageOpen} />;
      case 'landing':
        return <LandingTheme key="landing" onThemeChange={handleThemeChange} />;
      default:
        return <DeskTheme key="desk" onSubpageToggle={setIsSubpageOpen} />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-stone-900">
      {/* Universal Theme Switcher - Hidden when subpage is open or on self-contained theme headers */}
      <AnimatePresence>
        {!isSubpageOpen && theme !== 'landing' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ThemeSwitcher 
              currentTheme={theme} 
              onThemeChange={handleThemeChange} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Independent Theme Views */}
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="w-full h-full"
        >
          {renderTheme()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
