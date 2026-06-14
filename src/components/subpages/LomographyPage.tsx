import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import BlurImage from '../BlurImage';
import { LOMOGRAPHY_PHOTOS } from '../../data/photos_lomography';

interface LomographyPageProps {
  key?: string;
  onClose: () => void;
  playFeedback: () => void;
}

const PHOTOS = [
  { url: "https://bu.dusays.com/2026/01/27/69781cb0d8bbd.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/69781bd2440ca.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0498f398.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0496be89.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/6977a04967036.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/6977a049696ce.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bd8517.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bd3a0c.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bd23e6.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bd3b47.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bb586b.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bb5f9f.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bb590f.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bb5ad4.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a03bb7baa.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a027b45f5.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a027af2ff.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a02799201.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a027a9032.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/6977a027968fd.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0279a81e.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0279c8bf.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a027b6693.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/6977a027b0280.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/6977a01936a2e.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a01937b4d.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0193b30e.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a01949d55.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/6977a01949fa5.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/6977a01945d4e.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0193af05.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/6977a0193aee8.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/6977a01938d82.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe35faa.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe2eb34.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe169aa.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe141f1.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe2dfaf.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe194a8.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe2b2b1.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe283cc.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe13091.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779ffe12412.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb4c402.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb43ca0.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb2d6e4.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb41ee6.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb271c4.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb29be7.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb2b49c.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/69779feb2abd0.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9c1c44.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9c479f.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9c3b5b.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9bd55d.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9baed1.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9be541.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9ba3e5.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9c14bd.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd9b290a.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779fd99c6db.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb30a209.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb3038db.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb30be82.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb2edbf9.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb30a6f7.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb301bbd.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb30aea8.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb301d20.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb30468f.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779fb2e8f46.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779f977aeb5.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/01/27/69779f976ee60.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779f977e448.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/27/69779f977393f.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/27/69779f977209c.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/01/27/69779f976efe7.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/27/69779f9784516.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/69779f9784ab1.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d789d231bd.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78a94c251.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78b494b7c.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78b5e4623.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78b611a68.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78b895b0d.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78b8bf621.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78bba6140.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78bc41721.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d78bc9d663.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d7909521d4.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d790b54d28.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d790bb1c35.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d790d88fed.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d790f92697.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d790fd2a27.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d79101c99c.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d791127cbc.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d791482072.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d79160b877.jpg", ratio: 1.333 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d795a54d91.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d795a6344a.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d795c0c0d4.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d795ea7a03.jpg", ratio: 0.666 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d796f07e09.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d797e3702c.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/06/13/6a2d798048ccc.jpg", ratio: 1.5 },
];

export default function LomographyPage({ onClose, playFeedback }: LomographyPageProps) {
  const [isInteracting, setIsInteracting] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth < 768;
    return false;
  });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    const lockTimer = setTimeout(() => setIsInteracting(true), 1000);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(lockTimer);
    };
  }, []);

  // Randomize the photo order every time the component is mounted (when the subpage opens)
  const shuffledPhotos = useMemo(() => {
    return [...LOMOGRAPHY_PHOTOS].sort(() => Math.random() - 0.5);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(20px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      style={isMobile ? {
        backgroundColor: '#F9F7F5'
      } : { 
        backgroundColor: 'rgba(255, 255, 255, 0.01)',
        backdropFilter: 'blur(16px) saturate(160%)',
        WebkitBackdropFilter: 'blur(16px) saturate(160%)'
      }}
      className="fixed inset-0 z-50 flex flex-col no-scrollbar overflow-hidden"
    >
      {/* Interaction blocker */}
      {!isInteracting && (
        <div className="fixed inset-0 z-[200] cursor-wait" onClick={(e) => e.stopPropagation()} />
      )}
      {/* Navigation Header */}
      <header className="flex justify-between items-center px-6 py-8 md:px-12 shrink-0 select-none">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-stone-900 drop-shadow-sm">POLA‘S FILM</h1>
          <p className="text-[10px] font-mono tracking-[0.4em] text-stone-500 uppercase">GALLERY // fOR YOU</p>
        </div>
        
        <button 
          onClick={() => { playFeedback(); onClose(); }}
          className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Irregular Masonry Gallery - Adaptive & Random Heights */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-6 md:px-12 pb-20">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {shuffledPhotos.map((photo, i) => (
            <motion.div
              key={`${photo.url}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: Math.min(i * 0.02, 0.6), 
                duration: 0.8,
                ease: [0.33, 1, 0.68, 1] 
              }}
              className="break-inside-avoid relative group cursor-crosshair bg-stone-900/5 shadow-sm border border-stone-900/10"
            >
              <BlurImage 
                src={photo.url} 
                alt={`Archive ${i}`} 
                className="w-full"
                aspectRatio={photo.ratio}
                overlay={(
                  <>
                    {/* Grain / Dust Texture Overlay */}
                    <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')]" />
                    
                    {/* Subtle Gradient Fade on Hover (No tag) */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-t from-black/20 to-transparent" />
                  </>
                )}
              />
            </motion.div>
          ))}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="px-6 py-6 md:px-12 flex justify-between items-center text-[9px] font-mono text-stone-500 uppercase tracking-[0.2em] shrink-0 pointer-events-none">
        <span>Analog Archives // 2026</span>
        <span className="hidden sm:inline">Shot on 35mm Analog Film</span>
      </footer>
    </motion.div>
  );
}
