import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface ComputerPageProps {
  onClose: () => void;
  playFeedback: () => void;
  key?: string;
}

// Custom Pixel Icons via SVG - Refined B&W pixel-art style
const PixelIcons = {
  Pola: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* 45-Degree Pixelated Hammer Head - Solid Stepped Block */}
      <rect x="18" y="4" width="10" height="4" fill="currentColor" />
      <rect x="22" y="8" width="6" height="4" fill="currentColor" />
      <rect x="20" y="8" width="2" height="2" fill="currentColor" />
      
      {/* 45-Degree Pixelated Handle (Stepped Blocks) */}
      <rect x="16" y="10" width="4" height="4" fill="currentColor" />
      <rect x="13" y="13" width="4" height="4" fill="currentColor" />
      <rect x="10" y="16" width="4" height="4" fill="currentColor" />
      <rect x="7" y="19" width="4" height="4" fill="currentColor" />
      <rect x="4" y="22" width="4" height="4" fill="currentColor" />
    </svg>
  ),
  Bead: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* 4x4 Square Bead Matrix */}
      <rect x="6" y="6" width="4" height="4" fill="currentColor" />
      <rect x="12" y="6" width="4" height="4" fill="currentColor" />
      <rect x="18" y="6" width="4" height="4" fill="currentColor" />
      <rect x="24" y="6" width="4" height="4" fill="currentColor" />

      <rect x="6" y="12" width="4" height="4" fill="currentColor" />
      <rect x="12" y="12" width="4" height="4" fill="currentColor" opacity="0.3" />
      <rect x="18" y="12" width="4" height="4" fill="currentColor" />
      <rect x="24" y="12" width="4" height="4" fill="currentColor" />

      <rect x="6" y="18" width="4" height="4" fill="currentColor" />
      <rect x="12" y="18" width="4" height="4" fill="currentColor" />
      <rect x="18" y="18" width="4" height="4" fill="currentColor" />
      <rect x="24" y="18" width="4" height="4" fill="currentColor" />

      <rect x="6" y="24" width="4" height="4" fill="currentColor" />
      <rect x="12" y="24" width="4" height="4" fill="currentColor" />
      <rect x="18" y="24" width="4" height="4" fill="currentColor" opacity="0.3" />
      <rect x="24" y="24" width="4" height="4" fill="currentColor" />
    </svg>
  ),
  Ascii: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* Pixelated < > Symbols (Code Characters) */}
      <rect x="4" y="10" width="2" height="2" fill="currentColor" />
      <rect x="6" y="8" width="2" height="2" fill="currentColor" />
      <rect x="6" y="12" width="2" height="2" fill="currentColor" />
      <rect x="8" y="6" width="2" height="2" fill="currentColor" />
      <rect x="8" y="14" width="2" height="2" fill="currentColor" />

      <rect x="12" y="12" width="8" height="2" fill="currentColor" />

      <rect x="26" y="10" width="2" height="2" fill="currentColor" />
      <rect x="24" y="8" width="2" height="2" fill="currentColor" />
      <rect x="24" y="12" width="2" height="2" fill="currentColor" />
      <rect x="22" y="6" width="2" height="2" fill="currentColor" />
      <rect x="22" y="14" width="2" height="2" fill="currentColor" />
      
      {/* Bottom status line */}
      <rect x="4" y="22" width="24" height="2" fill="currentColor" opacity="0.4" />
    </svg>
  ),
  Blog: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* Pixelated Page Outline with Stepped Dog-ear */}
      <rect x="4" y="4" width="18" height="2" fill="currentColor" />
      <rect x="4" y="6" width="2" height="20" fill="currentColor" />
      <rect x="4" y="26" width="24" height="2" fill="currentColor" />
      <rect x="26" y="10" width="2" height="16" fill="currentColor" />
      
      {/* Stepped Corner */}
      <rect x="22" y="4" width="2" height="2" fill="currentColor" />
      <rect x="24" y="6" width="2" height="2" fill="currentColor" />
      <rect x="26" y="8" width="2" height="2" fill="currentColor" />
      
      {/* Lines of "Text" */}
      <rect x="8" y="10" width="12" height="2" fill="currentColor" />
      <rect x="8" y="14" width="14" height="2" fill="currentColor" />
      <rect x="8" y="18" width="14" height="2" fill="currentColor" />
      <rect x="8" y="22" width="8" height="2" fill="currentColor" />
    </svg>
  ),
  Xmas: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* Top Star */}
      <rect x="15" y="3" width="2" height="2" fill="currentColor" />
      {/* Tree Top Tier */}
      <rect x="15" y="6" width="2" height="2" fill="currentColor" />
      <rect x="13" y="8" width="6" height="2" fill="currentColor" />
      <rect x="11" y="10" width="10" height="2" fill="currentColor" />
      {/* Tree Middle Tier */}
      <rect x="9" y="12" width="14" height="2" fill="currentColor" />
      <rect x="7" y="14" width="18" height="2" fill="currentColor" />
      {/* Tree Bottom Tier */}
      <rect x="5" y="16" width="22" height="2" fill="currentColor" />
      <rect x="3" y="18" width="26" height="2" fill="currentColor" />
      {/* Ornaments / Lights */}
      <rect x="8" y="13" width="2" height="2" fill="currentColor" opacity="0.3" />
      <rect x="18" y="15" width="2" height="2" fill="currentColor" opacity="0.3" />
      <rect x="12" y="17" width="2" height="2" fill="currentColor" opacity="0.3" />
      <rect x="22" y="17" width="2" height="2" fill="currentColor" opacity="0.3" />
      {/* Trunk */}
      <rect x="13" y="20" width="6" height="5" fill="currentColor" />
      <rect x="11" y="25" width="10" height="2" fill="currentColor" />
    </svg>
  ),
  Halftone: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* Halftone Dot Matrix */}
      <rect x="5" y="5" width="2" height="2" fill="currentColor" />
      <rect x="12" y="5" width="3" height="3" fill="currentColor" />
      <rect x="19" y="5" width="4" height="4" fill="currentColor" />
      <rect x="25" y="4" width="5" height="5" fill="currentColor" />

      <rect x="5" y="12" width="3" height="3" fill="currentColor" />
      <rect x="12" y="12" width="4" height="4" fill="currentColor" />
      <rect x="19" y="11" width="5" height="5" fill="currentColor" />
      <rect x="25" y="11" width="6" height="6" fill="currentColor" />

      <rect x="4" y="19" width="4" height="4" fill="currentColor" />
      <rect x="11" y="18" width="5" height="5" fill="currentColor" />
      <rect x="18" y="18" width="6" height="6" fill="currentColor" />
      <rect x="25" y="18" width="6" height="6" fill="currentColor" opacity="0.5" />

      <rect x="4" y="25" width="5" height="5" fill="currentColor" />
      <rect x="11" y="25" width="6" height="6" fill="currentColor" />
      <rect x="18" y="25" width="6" height="6" fill="currentColor" opacity="0.5" />
      <rect x="25" y="25" width="6" height="6" fill="currentColor" opacity="0.2" />
    </svg>
  ),
  Snow: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      {/* Central Cross */}
      <rect x="15" y="4" width="2" height="24" fill="currentColor" />
      <rect x="4" y="15" width="24" height="2" fill="currentColor" />
      {/* Diagonals */}
      <rect x="8" y="8" width="2" height="2" fill="currentColor" />
      <rect x="10" y="10" width="2" height="2" fill="currentColor" />
      <rect x="12" y="12" width="2" height="2" fill="currentColor" />
      <rect x="22" y="8" width="2" height="2" fill="currentColor" />
      <rect x="20" y="10" width="2" height="2" fill="currentColor" />
      <rect x="18" y="12" width="2" height="2" fill="currentColor" />
      <rect x="8" y="22" width="2" height="2" fill="currentColor" />
      <rect x="10" y="20" width="2" height="2" fill="currentColor" />
      <rect x="12" y="18" width="2" height="2" fill="currentColor" />
      <rect x="22" y="22" width="2" height="2" fill="currentColor" />
      <rect x="20" y="20" width="2" height="2" fill="currentColor" />
      <rect x="18" y="18" width="2" height="2" fill="currentColor" />
      {/* Outer Branches */}
      <rect x="12" y="6" width="2" height="2" fill="currentColor" />
      <rect x="18" y="6" width="2" height="2" fill="currentColor" />
      <rect x="12" y="24" width="2" height="2" fill="currentColor" />
      <rect x="18" y="24" width="2" height="2" fill="currentColor" />
      <rect x="6" y="12" width="2" height="2" fill="currentColor" />
      <rect x="6" y="18" width="2" height="2" fill="currentColor" />
      <rect x="24" y="12" width="2" height="2" fill="currentColor" />
      <rect x="24" y="18" width="2" height="2" fill="currentColor" />
    </svg>
  ),
  Finder: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      <rect x="4" y="4" width="32" height="32" fill="white" />
      <rect x="4" y="4" width="32" height="2" fill="currentColor" />
      <rect x="4" y="34" width="32" height="2" fill="currentColor" />
      <rect x="4" y="6" width="2" height="28" fill="currentColor" />
      <rect x="34" y="6" width="2" height="28" fill="currentColor" />
      
      {/* Split Face Profile */}
      <rect x="19" y="6" width="2" height="12" fill="currentColor" />
      <rect x="15" y="18" width="10" height="2" fill="currentColor" />
      <rect x="23" y="20" width="2" height="6" fill="currentColor" />
      
      {/* Left Eye */}
      <rect x="10" y="11" width="4" height="4" fill="currentColor" />
      {/* Right Eye */}
      <rect x="26" y="11" width="4" height="4" fill="currentColor" />
      
      {/* Smiling Mouth curve */}
      <rect x="10" y="28" width="2" height="2" fill="currentColor" />
      <rect x="12" y="30" width="16" height="2" fill="currentColor" />
      <rect x="28" y="28" width="2" height="2" fill="currentColor" />
    </svg>
  ),
  Shutdown: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-current">
      <rect x="6" y="6" width="28" height="28" fill="white" />
      <rect x="6" y="6" width="28" height="2" fill="currentColor" />
      <rect x="6" y="32" width="28" height="2" fill="currentColor" />
      <rect x="6" y="8" width="2" height="24" fill="currentColor" />
      <rect x="32" y="8" width="2" height="24" fill="currentColor" />
      
      <rect x="6" y="6" width="28" height="6" fill="currentColor" opacity="0.1" />
      
      {/* Centered Structured Pixel X */}
      <rect x="12" y="12" width="4" height="4" fill="currentColor" />
      <rect x="24" y="12" width="4" height="4" fill="currentColor" />
      <rect x="15" y="15" width="4" height="4" fill="currentColor" />
      <rect x="21" y="15" width="4" height="4" fill="currentColor" />
      <rect x="18" y="18" width="4" height="4" fill="currentColor" />
      <rect x="15" y="21" width="4" height="4" fill="currentColor" />
      <rect x="21" y="21" width="4" height="4" fill="currentColor" />
      <rect x="12" y="24" width="4" height="4" fill="currentColor" />
      <rect x="24" y="24" width="4" height="4" fill="currentColor" />
    </svg>
  )
};

const NAV_LINKS = [
  { name: "Pola Tools", url: "https://polatools.capypola.cn/", icon: PixelIcons.Pola },
  { name: "Perler Bead", url: "https://perlerbead.capypola.cn/", icon: PixelIcons.Bead },
  { name: "ASCII Art", url: "https://ascii.capypola.cn/", icon: PixelIcons.Ascii },
  { name: "Merry Christmas", url: "https://xmas.capypola.cn/", icon: PixelIcons.Xmas },
  { name: "Halftone Printing", url: "https://dots.capypola.cn/", icon: PixelIcons.Halftone },
  { name: "SnowStorm", url: "https://vex.capypola.cn/", icon: PixelIcons.Snow },
  { name: "My Blog", url: "https://capypola.cn/", icon: PixelIcons.Blog }
];

const SOCIAL_LINKS = [
  { name: "GITHUB Ⅰ", url: "https://github.com/1477017264" },
  { name: "GITHUB Ⅱ", url: "https://github.com/CapyPola" },
  { name: "XIAOHONGSHU", url: "https://www.xiaohongshu.com/user/profile/5bf4ddf7b1ead600013fc02d?xsec_token=YBlEP5xr7m-duRYH-Gb50WG26PBqs7ptClgH0gTOYE1o4=&xsec_source=app_share&xhsshare=CopyLink&shareRedId=N0hINEdJSkBIOEpDTT4wNjY0PE1HNThN&apptime=1766868761&share_id=e20c9c0335d84ff6af96e54824582bfe" },
  { name: "BILIBILI", url: "https://space.bilibili.com/54369666?spm_id_from=333.1007.0.0" },
  { name: "INSTAGRAM", url: "https://www.instagram.com/capypola/" }
];

export default function ComputerPage({ onClose, playFeedback }: ComputerPageProps) {
  const [time, setTime] = useState(new Date());
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const lockTimer = setTimeout(() => setIsInteracting(true), 1000);
    return () => {
      clearInterval(timer);
      clearTimeout(lockTimer);
    };
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: 'numeric', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(20px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="fixed inset-0 z-[1000] bg-[#9e9e9e] flex flex-col antialiased select-none overflow-hidden"
      style={{ fontFamily: '"DotGothic16", monospace' }}
    >
      {/* Interaction blocker */}
      {!isInteracting && (
        <div className="fixed inset-0 z-[2000] cursor-wait" onClick={(e) => e.stopPropagation()} />
      )}
      <link href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap" rel="stylesheet" />
      
      {/* Macintosh System 7 Menu Bar */}
      <div className="h-[22px] bg-white border-b-2 border-black flex items-center px-4 justify-between text-[12px] z-[60] font-black">
        <div className="flex gap-4">
          <span className="hover:bg-black hover:text-white px-2 cursor-default font-black"></span>
          <span className="hover:bg-black hover:text-white px-2 cursor-default font-black">File</span>
          <span className="hover:bg-black hover:text-white px-2 cursor-default font-black">Edit</span>
          <span className="hover:bg-black hover:text-white px-2 cursor-default font-black">View</span>
          <span className="hover:bg-black hover:text-white px-2 cursor-default font-black">Special</span>
        </div>
        <div className="flex items-center font-black">
          <span className="mt-[1px]">{formatTime(time)}</span>
        </div>
      </div>

      {/* Desktop Wrapper */}
      <div className="flex-1 relative p-4 bg-[#8c8c8c] bg-[radial-gradient(#9e9e9e_1px,transparent_1px)] bg-[size:4px_4px]">
        
        {/* CRT Noise Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.05] z-50"
          style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))', backgroundSize: '100% 4px, 4px 100%' }}
        />

        {/* Icons (Desktop Items) */}
        <div className="absolute right-4 top-4 flex flex-col items-center gap-12 text-black">
          <div className="flex flex-col items-center gap-1 group active:invert cursor-pointer" onClick={() => playFeedback()}>
            <div className="w-[44px] h-[44px] flex items-center justify-center p-1">
               <PixelIcons.Finder />
            </div>
            <span className="text-[10px] bg-white group-active:bg-black group-active:text-white px-1 leading-none pt-1">Archive HD</span>
          </div>

          <div className="flex flex-col items-center gap-1 group active:invert cursor-pointer" onClick={() => { playFeedback(); onClose(); }}>
            <div className="w-[44px] h-[44px] relative flex items-center justify-center">
               <PixelIcons.Shutdown />
            </div>
            <span className="text-[10px] bg-white group-active:bg-black group-active:text-white px-1 leading-none pt-1">Shut Down</span>
          </div>
        </div>

        {/* Application Window */}
        <motion.div 
          initial={{ scale: 0.98, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          className="absolute inset-[15px] md:inset-[50px] md:right-[150px] bg-white border-2 border-black shadow-[1px_1px_0px_black] flex flex-col overflow-hidden"
        >
          {/* Authentic Macintosh Title Bar */}
          <div className="h-7 border-b-2 border-black bg-white flex items-center px-[3px] shrink-0 relative">
             {/* Leftmost Decorative Lines - Widened to move button in */}
             <div className="flex flex-col justify-between h-[15px] w-12 shrink-0 gap-[1px]">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-[1px] bg-black w-full" />
                ))}
             </div>

             {/* Close Box */}
             <div 
               onClick={(e) => { e.stopPropagation(); playFeedback(); onClose(); }}
               className="w-[15px] h-[15px] border-2 border-black bg-white cursor-pointer hover:bg-stone-100 active:invert shrink-0 ml-[4px] transition-colors"
             />
             
             {/* Lines between Close and Title */}
             <div className="flex-1 flex flex-col justify-between h-[15px] px-1 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-[1px] bg-black w-full" />
                ))}
             </div>
             
             {/* Title Center */}
             <div className="relative bg-white px-3 text-[12px] font-black tracking-tighter whitespace-nowrap">
               Capypola Explorer v1.5
             </div>

             {/* Lines between Title and Maximize */}
             <div className="flex-1 flex flex-col justify-between h-[15px] px-1 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-[1px] bg-black w-full" />
                ))}
             </div>

             {/* Maximize Box */}
             <div 
               className="w-[15px] h-[15px] border-2 border-black bg-white cursor-pointer hover:bg-stone-100 active:invert shrink-0 mr-[4px] transition-colors relative"
             >
                <div className="absolute top-0 left-0 w-[5px] h-[5px] border-r-2 border-b-2 border-black" />
             </div>

             {/* Rightmost Decorative Lines - Widened to move button in */}
             <div className="flex flex-col justify-between h-[15px] w-12 shrink-0 gap-[1px]">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-[1px] bg-black w-full" />
                ))}
             </div>
          </div>

          {/* Window Body */}
          <div className="flex-1 overflow-y-auto p-10 flex flex-col items-center">
            <div className="w-full max-w-2xl space-y-12">
              <header className="border-b-2 border-black border-dashed pb-8 text-center px-4">
                <h2 className="text-4xl font-black tracking-widest leading-none mb-3 decoration-black/20">CapyPola Web</h2>
                <div className="flex flex-wrap justify-center gap-6 text-[11px] font-bold opacity-60 uppercase">
                  <span>MEM: 1024KB</span>
                  <span>PROC: MC68030</span>
                  <span>CLOCK: SYNCED</span>
                </div>
              </header>

              {/* Grid of Link Folders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {NAV_LINKS.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playFeedback()}
                    className="flex flex-row items-center gap-6 p-5 border-2 border-black group transition-colors cursor-pointer"
                  >
                    <div className="w-14 h-14 border-2 border-current flex items-center justify-center shrink-0 bg-stone-50">
                      <link.icon />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold uppercase">{link.name}</h3>
                    </div>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto text-xl">→</span>
                  </a>
                ))}
              </div>

              {/* Social Links Section */}
              <div className="border-t-2 border-black border-dashed pt-8 space-y-4">
                <h4 className="text-[12px] font-black uppercase tracking-widest opacity-60">Directory: /Social/Contacts</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {SOCIAL_LINKS.map((link) => (
                    <a 
                      key={link.name}
                      href={link.url}
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => playFeedback()}
                      className="px-4 py-2 border-2 border-black text-[11px] font-black transition-all flex items-center justify-between group"
                    >
                      <span className="uppercase">{link.name}</span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">→</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Terminal Box */}
              <div className="bg-[#f0f0f0] border-2 border-black p-6 font-bold text-[11px] leading-relaxed relative">
                 <div className="absolute top-0 right-0 w-3 h-3 border-l-2 border-b-2 border-black"></div>
                 <p className="mb-3 italic opacity-60 uppercase border-b-2 border-black/10 pb-1">Console Session Logs:</p>
                 <p className="">{'>'} KERNEL_ARCHIVE_BOOT...</p>
                 <p className="">{'>'} REMOTE_RESOURCES: READY</p>
                 <p className="">{'>'} WELCOME_USER: IDENTIFIED</p>
                 <p className="mt-8 text-center opacity-40 uppercase tracking-tighter">
                   "A bicycle for the mind."
                 </p>
              </div>
            </div>
          </div>

          {/* Window Status Bar */}
          <div className="h-6 border-t-2 border-black px-4 flex items-center justify-between text-[11px] font-bold bg-[#f0f0f0] tracking-tighter shrink-0">
            <span>{NAV_LINKS.length} items found</span>
            <div className="flex items-center gap-4">
               <span className="hidden sm:inline">Capacity: 1.4 MB</span>
               <div className="w-16 h-3 border-2 border-black p-[2px]">
                  <div className="w-3/4 h-full bg-black"></div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        * { image-rendering: pixelated; }
        ::-webkit-scrollbar { width: 16px; border-left: 2px solid black; }
        ::-webkit-scrollbar-track { background: white; }
        ::-webkit-scrollbar-thumb { background: white; border: 2px solid black; box-shadow: inset 2px 2px 0px white; }
        ::-webkit-scrollbar-thumb:active { background: black; }
      `}} />
    </motion.div>
  );
}
