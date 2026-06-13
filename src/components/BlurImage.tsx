import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BlurImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string | number;
  overlay?: React.ReactNode;
}

const BlurImage: React.FC<BlurImageProps> = ({ src, alt, className, aspectRatio, overlay }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Convert numerical or string ratio to CSS format
  const getStyleAspect = () => {
    if (!aspectRatio) return undefined;
    const ratioNum = parseFloat(String(aspectRatio));
    if (!isNaN(ratioNum) && ratioNum > 0) {
      // Data ratio is W/H (e.g., 1.5 for landscape, 0.75 for portrait)
      return { aspectRatio: `${ratioNum}` };
    }
    return undefined;
  };

  const style = getStyleAspect();

  return (
    <div className={`relative w-full ${className || ''}`}>
      {/* 
        Space reservation: Use aspect-ratio on a placeholder div only while not loaded.
        This prevents layout shifts (the "抽搐" mentioned by the user).
      */}
      {!isLoaded && style && (
        <div 
          className="w-full bg-stone-200/50 animate-pulse overflow-hidden relative"
          style={style}
        >
          <img 
            src={src} 
            alt="" 
            className="w-full h-full object-cover scale-110 blur-2xl opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* 
        The real image: w-full h-auto ensures it follows its native proportions.
        We don't use h-full or object-cover to avoid "截断" (truncation).
      */}
      <motion.img
        src={src}
        alt={alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-auto block relative z-10 ${!isLoaded ? 'absolute top-0 left-0 opacity-0' : 'opacity-100'}`}
        referrerPolicy="no-referrer"
      />

      {overlay}
    </div>
  );
};

export default BlurImage;
