import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppTheme } from '../types';
import { ChevronDown, Palette, Monitor, Laptop, Waves, Layout } from 'lucide-react';

interface ThemeSwitcherProps {
  currentTheme: AppTheme;
  onThemeChange: (theme: AppTheme) => void;
}

const THEMES: { id: AppTheme; name: string; nameZh: string; icon: React.ReactNode; color: string }[] = [
  { id: 'desk', name: 'Vintage Desk', nameZh: '复古桌面', icon: <Monitor size={14} />, color: 'bg-stone-500' },
  { id: 'landing', name: 'Editorial Landing', nameZh: '极简主页', icon: <Layout size={14} />, color: 'bg-indigo-600' },
];

export default function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isDesk = currentTheme === 'desk';

  return (
    <div className="fixed top-6 right-6 z-[100] font-sans">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={isDesk 
            ? "flex items-center space-x-1.5 px-3 py-1.5 bg-transparent border-none shadow-none text-stone-600/60 hover:text-stone-850 tracking-[0.22em] uppercase font-mono text-[9.5px] select-none cursor-pointer transition-colors"
            : "flex items-center space-x-3 px-4 py-2 bg-white/80 backdrop-blur-md border border-stone-200 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 group"
          }
        >
          {isDesk ? (
            <>
              <span>主题: {THEMES.find(t => t.id === currentTheme)?.nameZh}</span>
              <ChevronDown 
                size={11} 
                className={`text-stone-500/60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
              />
            </>
          ) : (
            <>
              <div className="p-1 rounded-full bg-stone-100 group-hover:rotate-12 transition-transform">
                <Palette size={16} className="text-stone-600" />
              </div>
              <span className="text-[13px] font-medium text-stone-700 capitalize">
                {THEMES.find(t => t.id === currentTheme)?.nameZh}
              </span>
              <ChevronDown 
                size={14} 
                className={`text-stone-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
              />
            </>
          )}
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop for closing */}
              <div 
                className="fixed inset-0 z-[-1]" 
                onClick={() => setIsOpen(false)}
              />
              
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className={isDesk
                  ? "absolute top-full mt-1 right-0 w-36 flex flex-col items-end gap-1 py-1 text-right font-mono text-[9.5px] tracking-[0.22em] uppercase"
                  : "absolute top-full mt-2 right-0 w-48 bg-white border border-stone-100 rounded-2xl shadow-xl overflow-hidden py-1"
                }
              >
                {THEMES.map((theme) => {
                  const isActive = currentTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => {
                        onThemeChange(theme.id);
                        setIsOpen(false);
                      }}
                      className={isDesk
                        ? `w-full flex items-center justify-end gap-1.5 px-3 py-1.5 text-right transition-colors cursor-pointer select-none border-none bg-transparent ${
                            isActive 
                              ? 'text-stone-850 font-bold' 
                              : 'text-stone-600/60 hover:text-stone-850 font-light'
                          }`
                        : `w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors ${
                            isActive 
                              ? 'bg-stone-50 text-stone-900' 
                              : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700'
                          }`
                      }
                    >
                      {isDesk ? (
                        <>
                          <div className="flex items-center space-x-1">
                            <span className="opacity-60">{theme.icon}</span>
                            <span>{theme.nameZh}</span>
                          </div>
                          {isActive && (
                            <div className="w-1 h-1 rounded-full bg-stone-700" />
                          )}
                        </>
                      ) : (
                        <>
                          <div className={`p-1.5 rounded-lg ${isActive ? theme.color + ' text-white' : 'bg-stone-100 text-stone-400'}`}>
                            {theme.icon}
                          </div>
                          <span className="text-[13px] font-medium">{theme.nameZh}</span>
                          {isActive && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-stone-900" />
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
