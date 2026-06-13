import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import BlurImage from '../BlurImage';

interface PolaroidGoPageProps {
  key?: string;
  onClose: () => void;
  playFeedback: () => void;
}

const PHOTOS = [
  { url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&q=80&w=800", aspect: "aspect-square" },
  { url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&q=80&w=800", aspect: "aspect-square" },
  { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&q=80&w=800", aspect: "aspect-square" },
  { url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&q=80&w=800", aspect: "aspect-square" },
  { url: "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&q=80&w=800", aspect: "aspect-square" },
  { url: "https://images.unsplash.com/photo-1526650453181-42cbba1727c6?auto=format&q=80&w=800", aspect: "aspect-square" },
];

export default function PolaroidGoPage({ onClose, playFeedback }: PolaroidGoPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#EBE9E4] text-stone-800 flex flex-col"
    >
      <header className="flex justify-between items-center px-6 py-6 md:px-12 md:py-10 shrink-0">
        <div className="space-y-1">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight uppercase">Polaroid Lab</h1>
          <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">Instant Memories • Series Go</p>
        </div>
        
        <button 
          onClick={() => { playFeedback(); onClose(); }}
          className="p-3 rounded-full border border-stone-300 hover:border-stone-800 transition-colors cursor-pointer group"
        >
          <X className="w-5 h-5 text-stone-400 group-hover:text-stone-800" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 md:px-12 pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid relative group cursor-crosshair rounded-sm bg-white p-3 shadow-sm border border-stone-200"
            >
              <BlurImage 
                src={photo.url} 
                alt={`Instant shot ${i}`} 
                className="w-full grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
                aspectRatio={1}
              />
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="px-6 py-8 md:px-12 border-t border-stone-200/50 flex justify-between items-center text-[9px] font-mono text-stone-400 uppercase tracking-[0.2em] shrink-0">
        <span>Instant Archive // 2026</span>
        <span className="hidden sm:inline">Chemical Emulsion Generation</span>
      </footer>
    </motion.div>
  );
}
