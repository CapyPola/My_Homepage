import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTheme } from './types';
import ThemeSwitcher from './components/ThemeSwitcher';
import DeskTheme from './components/themes/DeskTheme';
import MinimalTheme from './components/themes/MinimalTheme';
import RetroTheme from './components/themes/RetroTheme';

export default function App() {
  const [theme, setTheme] = useState<AppTheme>('desk');
  const [isSubpageOpen, setIsSubpageOpen] = useState(false);

  const renderTheme = () => {
    switch (theme) {
      case 'desk':
        return <DeskTheme key="desk" onSubpageToggle={setIsSubpageOpen} />;
      case 'minimal':
        return <MinimalTheme key="minimal" onThemeChange={setTheme} />;
      case 'retro':
        return <RetroTheme key="retro" />;
      default:
        return <DeskTheme key="default" onSubpageToggle={setIsSubpageOpen} />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-stone-100">
      {/* Universal Theme Switcher - Hidden when subpage is open or on minimal glass theme */}
      <AnimatePresence>
        {!isSubpageOpen && theme !== 'minimal' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ThemeSwitcher 
              currentTheme={theme} 
              onThemeChange={(newTheme) => setTheme(newTheme)} 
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
