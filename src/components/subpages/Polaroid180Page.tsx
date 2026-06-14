import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import BlurImage from '../BlurImage';

interface Polaroid180PageProps {
  key?: string;
  onClose: () => void;
  playFeedback: () => void;
}

const PHOTOS = [
  { url: "https://bu.dusays.com/2026/01/26/697729f7eff42.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/697729f7d81ba.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/697729f7d9949.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/697729f82795a.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/26/697729f826aa0.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/697729f7f1f58.jpg", ratio: 0.66 },
  { url: "https://bu.dusays.com/2026/01/26/697729f7ec43f.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd709786.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd6dfbcc.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd71ada5.jpg", ratio: 1.2 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd72b5d6.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd70a218.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd72e1e2.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd718893.jpg", ratio: 0.66 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c47450.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c3e533.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c3dd9b.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c56f30.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c52f71.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c4f0e7.jpg", ratio: 1.2 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c52445.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c55b15.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c4da7e.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/697729f869c83.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/69772fd7226c5.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/697770cea1765.jpg", ratio: 0.66 },
  { url: "https://bu.dusays.com/2026/01/26/697770ce9f3b5.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/6977703c76c44.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/6977725c06f0c.jpg", ratio: 1.2 },
  { url: "https://bu.dusays.com/2026/01/26/697770ceab40d.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/697770ce9f917.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/26/697729f77a0d4.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/6977725c0b951.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/6977725c09df8.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/6977725c0729a.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa4c71c.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa4bf4a.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/6977725c0e4c5.jpg", ratio: 1.2 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa4fadc.jpg", ratio: 0.8 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa4b2db.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa56508.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa590c1.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/26/697772fa57ebb.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/6977754b3ae86.jpg", ratio: 1.5 },
  { url: "https://bu.dusays.com/2026/01/26/6977754b3ac1f.jpg", ratio: 0.75 },
  { url: "https://bu.dusays.com/2026/01/26/6977745c678ec.jpg", ratio: 1.2 },
  { url: "https://bu.dusays.com/2026/01/27/697791a88db23.jpg", ratio: 1 },
  { url: "https://bu.dusays.com/2026/01/27/697791a88db2a.jpg", ratio: 1.33 },
  { url: "https://bu.dusays.com/2026/01/26/6977754b3ad9e.jpg", ratio: 0.8 },
];

export default function Polaroid180Page({ onClose, playFeedback }: Polaroid180PageProps) {
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const lockTimer = setTimeout(() => setIsInteracting(true), 1000);
    return () => clearTimeout(lockTimer);
  }, []);

  const shuffledPhotos = useMemo(() => {
    return [...PHOTOS].sort(() => Math.random() - 0.5);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(20px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      style={{ 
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
      <header className="flex justify-between items-center px-6 py-8 md:px-12 shrink-0 select-none">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-stone-900 drop-shadow-sm">FUJIFILM INSTAX</h1>
          <p className="text-[10px] font-mono tracking-[0.4em] text-stone-500 uppercase">Gallery // Discovery</p>
        </div>
        
        <button 
          onClick={() => { playFeedback(); onClose(); }}
          className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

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
                    <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')]" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-t from-black/20 to-transparent" />
                  </>
                )}
              />
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="px-6 py-6 md:px-12 flex justify-between items-center text-[9px] font-mono text-stone-500 uppercase tracking-[0.2em] shrink-0 pointer-events-none">
        <span>Instant Archives // 2026</span>
        <span className="hidden sm:inline">SHOT ON POLAROID MODEL 180 & MAMIYA RB67 PRO SD</span>
      </footer>
    </motion.div>
  );
}
