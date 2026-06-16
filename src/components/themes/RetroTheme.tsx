import React from 'react';
import { motion } from 'motion/react';

export default function RetroTheme() {
  return (
    <div className="w-full h-screen bg-[#1a1a1a] text-[#00ff41] flex flex-col items-center justify-center font-mono">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border-2 border-[#00ff41] p-8 md:p-16 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 bg-[#00ff41] text-black px-2 py-0.5 text-xs">SYSTEM READY</div>
        
        <h1 className="text-3xl md:text-5xl mb-8 animate-pulse">{`> RETRO_SPACE`}</h1>
        
        <div className="space-y-4 max-w-lg">
          <p className="text-sm md:text-base leading-relaxed">
            [SYS_LOG] INITIALIZING LEGACY MODULE...<br/>
            [SYS_LOG] ESTABLISHING INDEPENDENT BUFFER...<br/>
            [SYS_LOG] RETRO THEME ACTIVE.
          </p>
          <div className="pt-8 grid grid-cols-2 gap-4">
            <div className="border border-[#00ff41]/30 p-2 text-xs">CPU: ARCHIVED</div>
            <div className="border border-[#00ff41]/30 p-2 text-xs">RAM: VOLATILE</div>
            <div className="border border-[#00ff41]/30 p-2 text-xs">OS: VAPORWARE</div>
            <div className="border border-[#00ff41]/30 p-2 text-xs">NET: DISCONNECTED</div>
          </div>
        </div>
        
        <div className="mt-12 flex items-center space-x-2">
          <div className="w-2 h-4 bg-[#00ff41] animate-blink"></div>
          <span className="text-xs uppercase opacity-70">Waiting for input...</span>
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink { animation: blink 1s infinite; }
      `}} />
    </div>
  );
}
