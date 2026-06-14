import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { PHOTOS } from '../../data/photos';

interface Sx70PageProps {
  key?: string;
  onClose: () => void;
  playFeedback: () => void;
}

export default function Sx70Page({ onClose, playFeedback }: Sx70PageProps) {
  const [currentPage, setCurrentPage] = useState(0); // 0 is cover, 1..totalSheets-1 are pages inside
  const [scale, setScale] = useState(() => {
    if (typeof window === 'undefined') return 1;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const isMob = vw < 768;
    const targetWidth = isMob ? 920 : 1000;
    const targetHeight = 680;
    const scaleX = (vw - 80) / targetWidth;
    const scaleY = (vh - 120) / targetHeight;
    return Math.min(1.2, scaleX, scaleY);
  });
  const [hoverRot, setHoverRot] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false); // Use state instead of ref for transition control
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Dynamic book container scaling for narrow/mobile screens to prevent overflow
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [zoomedPhotoUrl, setZoomedPhotoUrl] = useState<string | null>(null);
  const [zoomedSide, setZoomedSide] = useState<'left' | 'right' | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const justZoomedRef = useRef(false);

  const handleZoomToggle = (url: string, side: 'left' | 'right') => {
    if (!isReady || isDraggingInternalRef.current) return;
    setZoomedPhotoUrl(url);
    setZoomedSide(side);
    playFeedback();
    
    // Reset hover rotation to starting position for smoother transition
    setHoverRot({ x: 0, y: 0 });
    
    justZoomedRef.current = true;
    setTimeout(() => { justZoomedRef.current = false; }, 500);
  };

  const handleZoomOut = () => {
    if (!isReady) return;
    setZoomedPhotoUrl(null);
    setZoomedSide(null);
    playFeedback();
    
    // Reset hover rotation for exit transition
    setHoverRot({ x: 0, y: 0 });
    
    justZoomedRef.current = true;
    setTimeout(() => { justZoomedRef.current = false; }, 500);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
      setIsInteracting(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      setIsMobile(vw < 768);
      
      // Calculate scale based on both width (840px book spread + padding) and height (530px book + buttons)
      const targetWidth = currentPage > 0 ? (vw < 768 ? 920 : 1000) : 600; 
      const targetHeight = 680;
      
      const scaleX = (vw - 80) / targetWidth;
      const scaleY = (vh - 120) / targetHeight;
      const newScale = Math.min(1.2, scaleX, scaleY);
      setScale(newScale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentPage]);

  const isOpen = currentPage > 0;

  // Fully closing the book when currentPage is 0
  useEffect(() => {
    if (currentPage === 0) {
      // Any specific logic for closed state
    }
  }, [currentPage]);

  // Layout adjustment:
  // Sheet 0: Cover (F) / Photo 0 (B)
  // Sheet 1: Photo 1 (F) / Photo 2 (B)
  // ...and so on.
  // total photo pages needed = (Photos length + 1 - 1 cover front)? 
  // If P=48. Photo 0 is Sheet 0 Back. Photos 1..47 are 47 photos.
  // Sheets 1..23 cover 46 photos (1..46). Sheet 24 Front is Photo 47.
  // totalSheets = Math.ceil((PHOTOS.length + 1) / 2) + 1 (for guide/back cover sheet)
  // Total sheets calculation (without photo on inside cover)
  const totalSheets = useMemo(() => Math.ceil((PHOTOS.length + 1) / 2) + 1, []); 

  const visibleSheetIndices = useMemo(() => {
    const indices = new Set<number>();
    indices.add(0); // Front cover
    indices.add(totalSheets - 1); // Back cover
    
    // Always include the current spread (currentPage and its partner)
    const normalizedPage = currentPage % 2 === 0 ? currentPage : currentPage - 1;
    indices.add(normalizedPage);
    if (normalizedPage + 1 < totalSheets) indices.add(normalizedPage + 1);

    if (isMobile) {
      // Mobile optimization: Tight window for memory, just enough for the flip animation
      const windowSize = 2; 
      for (let i = normalizedPage - windowSize; i <= normalizedPage + windowSize; i++) {
        if (i >= 0 && i < totalSheets) indices.add(i);
      }
      // Only keep covers for fixed stack feel
      indices.add(0);
      indices.add(totalSheets - 1);
    } else {
      // Desktop: Standard virtualization for smooth zoom/scroll
      const windowSize = 8; 
      for (let i = normalizedPage - windowSize; i <= normalizedPage + windowSize; i++) {
        if (i >= 0 && i < totalSheets) indices.add(i);
      }
      
      const step = 4;
      for (let i = 0; i < totalSheets; i += step) {
          indices.add(i);
      }
    }
    
    return Array.from(indices).sort((a, b) => a - b);
  }, [totalSheets, currentPage, isMobile, zoomedPhotoUrl]);

  const handleNextPage = () => {
    if (currentPage < totalSheets - 1) {
      playFeedback();
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      playFeedback();
      setCurrentPage(prev => prev - 1);
    }
  };

  // Click handler: distinguish between opening and turning
  const handleBookClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isReady) return;
    // If dragging happened, don't trigger click
    if (isDraggingInternalRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    
    // If closed, any click opens to the first page
    if (currentPage === 0) {
      playFeedback();
      setCurrentPage(1);
      return;
    }

    const isLeftSide = clickX < rect.width / 2;
    if (isLeftSide) {
      handlePrevPage();
    } else {
      handleNextPage();
    }
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    setIsHovering(true);
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Track relative to the entire screen for a better 'immersion'
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    
    // Disable hover rotation during the initial phase of zoom to keep animation smooth
    if (justZoomedRef.current) return;

    const factor = zoomedPhotoUrl ? 0.08 : 1;
    const multiplier = (isOpen ? 8 : 15) * factor;
    setHoverRot({ x: y * -multiplier, y: x * multiplier });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setHoverRot({ x: 0, y: 0 });
  };

  // Mouse/Touch Drag for flipping
  const dragStartX = useRef(0);
  const isDraggingInternalRef = useRef(false);

  const startDrag = (clientX: number) => {
    if (!isReady) return;
    dragStartX.current = clientX;
    isDraggingInternalRef.current = false;
  };

  const moveDrag = (clientX: number) => {
    const deltaX = clientX - dragStartX.current;
    if (Math.abs(deltaX) > 10) {
      if (!isDragging) setIsDragging(true);
      isDraggingInternalRef.current = true;
    }
  };

  const endDrag = (clientX: number) => {
    const deltaX = clientX - dragStartX.current;
    if (Math.abs(deltaX) > 80) {
      if (deltaX > 0) {
        handlePrevPage();
      } else {
        handleNextPage();
      }
    }
    
    setIsDragging(false);
    // Small delay to ensure click handler doesn't fire if we dragged
    setTimeout(() => {
      isDraggingInternalRef.current = false;
    }, 50);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowLeft') handlePrevPage();
      if (e.key === 'ArrowRight') handleNextPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentPage]);

  const renderPageContent = (
    sheetIdx: number, 
    side: "front" | "back", 
    totalSheets: number
  ): React.ReactNode => {
    
    // PAGE DISPATCHER:
    // Sheet 0 Front: Cover
    if (sheetIdx === 0 && side === "front") {
      return (
        <div 
          className="w-full h-full bg-[#F2BAC9] flex flex-col items-center justify-center select-none relative overflow-hidden"
        >
          {/* Cardboard Edge Detail (Simulated thickness) */}
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-black/5 z-20 pointer-events-none" />
          
          {/* Recessed Square Frame */}
          <div className="relative group perspective-1000">
            {/* Outer Cardboard Surface - Inset shadow only as requested, border removed */}
            <div className="relative w-72 h-72 bg-[#F2BAC9] p-0 rounded-sm shadow-[inset_0_0_60px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden">
              {/* The photo itself with an inner shadow */}
              <div className="relative w-[250px] h-[250px] bg-stone-900 overflow-hidden rounded-[2px]">
                <img 
                  src="https://bu.dusays.com/2026/06/13/6a2d6ebf79e9a.png" 
                  alt="Cover"
                  className="w-full h-full object-cover grayscale-[10%] contrast-110 saturate-[90%] select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
                {/* Inner Shadow Layer on the image as requested */}
                <div className="absolute inset-0 shadow-[inset_0_2px_10px_rgba(0,0,0,0.6)] pointer-events-none z-20" />
              </div>
            </div>
  
            {/* Cardboard Surface Texture Overlay (Subtle grain) */}
            <div className="absolute inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] opacity-[0.04]" />
          </div>
        </div>
      );
    }
  
    // Back cover
    if (sheetIdx === totalSheets - 1 && side === "back") {
      return (
        <div 
          className="w-full h-full bg-[#1A0F09] text-[#F3EEE3] flex flex-col justify-between p-8 select-none relative overflow-hidden"
        >
          <div className="absolute inset-4 sm:inset-5 border-2 border-double border-amber-600/20 rounded-lg pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-black/40 pointer-events-none" />
          <div className="text-center font-mono text-[9px] tracking-[0.3em] text-amber-500/60 uppercase font-bold mt-4">
            LAND CAMERA LEATHER
          </div>
          <div className="my-auto text-center space-y-4">
            <div className="text-2xl font-serif text-[#E8E2D9] tracking-[0.2em] font-semibold">
              閣 誌
            </div>
            <p className="text-[10px] uppercase font-mono tracking-widest text-stone-500">
              SX-70 Edition Back cover
            </p>
            <div className="w-10 h-[1px] bg-amber-600/20 mx-auto" />
          </div>
        </div>
      );
    }
  
    // Calculate photo index
    // Fixed photo indexing
    let activePhotoIdx = -1;
    if (sheetIdx === 0 && side === "back") {
      activePhotoIdx = 0;
    } else if (sheetIdx > 0 && sheetIdx < totalSheets - 1) {
      activePhotoIdx = side === "front" ? (2 * sheetIdx - 1) : (2 * sheetIdx);
    }
  
    const photo = activePhotoIdx >= 0 && activePhotoIdx < PHOTOS.length ? PHOTOS[activePhotoIdx] : null;
  
    // Only show "End of Stream" on the last logical page
    const showEndMessage = !photo && (sheetIdx === totalSheets - 1 && side === "front");
  
    const isPaperPage = !((sheetIdx === 0 && side === "front") || (sheetIdx === totalSheets - 1 && side === "back"));
    const isInsideCover = (sheetIdx === 0 && side === "back") || (sheetIdx === totalSheets - 1 && side === "front");
  
    return (
      <div 
        className={`w-full h-full flex flex-col items-center justify-center p-6 relative
          ${isPaperPage ? 'bg-[#0A0A0A]' : (sheetIdx === 0 && side === "front" ? 'bg-[#1A0F09]' : 'bg-[#F8F6F0]')}
        `}
        style={isPaperPage ? {
          backgroundImage: isInsideCover ? 'none' : `
            linear-gradient(45deg, rgba(255,255,255,0.035) 0.5px, transparent 0.5px),
            linear-gradient(-45deg, rgba(255,255,255,0.035) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '4px 4px',
          boxShadow: isInsideCover ? 'inset 0 0 80px rgba(0,0,0,0.9)' : 'inset 0 0 120px rgba(0,0,0,0.85)'
        } : {}}
      >
        {/* Universal Interaction Zones: Top for Zoom, blocking click flips */}
        {!zoomedPhotoUrl && isPaperPage && (
          <div className="absolute inset-x-6 inset-y-6 flex flex-col z-[30]">
            <div 
              className="h-1/2 w-full cursor-zoom-in"
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (photo) handleZoomToggle(photo.url, side === "front" ? "right" : "left");
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="h-1/2 w-full pointer-events-none" />
          </div>
        )}

        {isInsideCover && (
          <div className="absolute inset-4 border border-white/5 rounded-lg pointer-events-none" />
        )}
        {photo && (Math.abs(sheetIdx - currentPage) <= (isMobile ? 3 : 8)) ? (
          <div className="w-full h-full flex flex-col items-center justify-center">
            {/* Pure Image View with subtle depth shadow */}
            <div className="relative h-full flex items-center justify-center overflow-hidden">
              <img 
                src={photo.url} 
                alt={photo.caption}
                className="max-w-full max-h-full object-contain shadow-[0_4px_16px_rgba(0,0,0,0.3)] select-none pointer-events-none"
                loading={Math.abs(sheetIdx - currentPage) <= 1 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
              />
            </div>
          </div>
        ) : showEndMessage ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2 text-stone-700">
            <BookOpen className="w-8 h-8 opacity-20 mx-auto" />
            <p className="font-mono text-[9px] uppercase tracking-widest">End of Stream</p>
          </div>
        ) : (
          <div className="w-full h-full" />
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(20px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={isMobile ? {
        backgroundColor: '#FCFAF7',
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none'
      } : { 
        backgroundColor: 'rgba(255, 255, 255, 0.01)',
        backdropFilter: 'blur(16px) saturate(160%)',
        WebkitBackdropFilter: 'blur(16px) saturate(160%)'
      }}
      className="fixed inset-0 z-50 text-stone-850 flex flex-col items-center justify-center overflow-hidden cursor-default select-none"
    >
      {/* Global interaction blocker during entry animation */}
      {!isInteracting && (
        <div className="fixed inset-0 z-[200] cursor-wait" onClick={(e) => e.stopPropagation()} />
      )}

      {/* Background Double Click to Zoom Out - Now the only place to zoom out */}
      {zoomedPhotoUrl && (
        <div 
          className="absolute inset-0 z-40 bg-black/10 cursor-alias" 
          onDoubleClick={(e) => {
            e.stopPropagation();
            handleZoomOut();
          }}
          onClick={(e) => e.stopPropagation()}
        />
      )}

      {/* Primary 3D Interaction Stage */}
      <main 
        ref={containerRef}
        className="relative w-full h-full flex flex-col items-center justify-center p-4"
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => {
          handleMouseMove(e);
          moveDrag(e.clientX);
        }}
        onMouseUp={(e) => endDrag(e.clientX)}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => {
          moveDrag(e.touches[0].clientX);
        }}
        onTouchEnd={(e) => {
          if (e.changedTouches && e.changedTouches.length > 0) {
            endDrag(e.changedTouches[0].clientX);
          }
        }}
      >
        {/* Book Container with Side Buttons on Desktop Screen */}
        <div className="relative flex items-center gap-4 md:gap-12 lg:gap-24">
          
          {/* Desktop Left Nav Button */}
          {isOpen && (
            <button
              onClick={(e) => { e.stopPropagation(); handlePrevPage(); }}
              onDoubleClick={(e) => e.stopPropagation()}
              className="hidden md:flex w-12 h-12 items-center justify-center p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md z-[110]"
              style={{ transform: `scale(${1/scale})` }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div 
            className="relative"
            style={{ 
              transform: `scale(${scale})`,
              perspective: "2500px",
              transition: "transform 1s cubic-bezier(0.22, 1, 0.36, 1)",
              zIndex: zoomedPhotoUrl ? 100 : "auto"
            }}
          >
            <motion.div 
              onClick={(e) => {
                if (!zoomedPhotoUrl) {
                  handleBookClick(e);
                }
              }}
              className="relative h-[530px]"
              animate={{
                transform: isOpen 
                  ? `rotateX(${hoverRot.x + (zoomedPhotoUrl ? 0 : 5)}deg) rotateY(${hoverRot.y}deg) rotateZ(0deg) translateZ(${zoomedPhotoUrl ? '950px' : '0px'}) translateX(${zoomedPhotoUrl ? (zoomedSide === 'left' ? '210px' : '-210px') : '0px'})` 
                  : `rotateX(${hoverRot.x}deg) rotateY(${hoverRot.y}deg) rotateZ(0deg) translateX(-205px)`,
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1]
              }}
              style={{
                width: "840px",
                transformStyle: "preserve-3d",
                willChange: isMobile ? "auto" : "transform",
                cursor: zoomedPhotoUrl ? "default" : "pointer"
              }}
            >
              {/* Spine Binder (Integrated persistent element) */}
              <div 
                className="absolute top-1 bottom-1 left-1/2 -ml-[12px] w-[24px] bg-[#1A0F09] z-50 pointer-events-none border-x border-black/30 flex flex-col justify-between py-10 items-center transition-opacity duration-1000"
                style={{
                  transform: "translateZ(2px)",
                  opacity: isOpen ? 1 : 0
                }}
              >
                <div className="w-3 h-5 rounded bg-black/60 shadow-inner border border-white/5" />
                <div className="w-3 h-5 rounded bg-black/60 shadow-inner border border-white/5" />
                <div className="w-3 h-5 rounded bg-black/60 shadow-inner border border-white/5" />
                <div className="w-3 h-5 rounded bg-black/60 shadow-inner border border-white/5" />
                <div className="w-3 h-5 rounded bg-black/60 shadow-inner border border-white/5" />
              </div>

              {/* 3D Sheets with Selective Rendering for Performance */}
              {visibleSheetIndices.map((sheetIdx) => {
                const isFlipped = sheetIdx < currentPage;
                const zIndex = isFlipped ? sheetIdx : totalSheets - sheetIdx;
                const angle = isFlipped ? -180 : 0;
                const thicknessFactor = 0.35; 
                const thicknessZ = isFlipped ? (sheetIdx * thicknessFactor) : ((totalSheets - sheetIdx) * thicknessFactor);

                return (
                  <motion.div
                    key={sheetIdx}
                    className="absolute top-0 bottom-0 w-[412px]"
                    style={{
                      left: "420px",
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      zIndex: zIndex,
                    }}
                    initial={false}
                    animate={{ 
                      rotateY: angle + (!isOpen ? -0.3 * (totalSheets - sheetIdx) : 0),
                      z: thicknessZ,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: isMobile ? 65 : 45, 
                      damping: 22,
                      mass: 0.9,
                      restDelta: 0.001
                    }}
                  >
                    <div 
                      className="absolute inset-0 bg-[#0A0A0A] rounded-r-xl border border-stone-800/30 flex flex-col justify-between overflow-hidden"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "translateZ(0.5px)"
                      }}
                    >
                      <div className={`absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/60 to-transparent pointer-events-none z-10 ${sheetIdx === 0 ? 'opacity-0' : 'opacity-100'}`} />
                      {renderPageContent(sheetIdx, "front", totalSheets)}
                    </div>

                    <div 
                      className="absolute inset-0 bg-[#0A0A0A] rounded-l-xl border border-stone-800/30 flex flex-col justify-between overflow-hidden"
                      style={{
                        transform: "rotateY(180deg) translateZ(0.5px)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden"
                      }}
                    >
                      <div className={`absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/60 to-transparent pointer-events-none z-10 ${sheetIdx === totalSheets - 1 ? 'opacity-0' : 'opacity-100'}`} />
                      {renderPageContent(sheetIdx, "back", totalSheets)}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Desktop Right Nav Button */}
          {isOpen && (
            <button
              onClick={(e) => { e.stopPropagation(); handleNextPage(); }}
              onDoubleClick={(e) => e.stopPropagation()}
              className="hidden md:flex w-12 h-12 items-center justify-center p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md z-[110]"
              style={{ transform: `scale(${1/scale})` }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Removed redundant standalone shadows */}

        {/* Mobile / Tablet Controls (Visible when small screen) */}
        <div className="mt-12 flex flex-col items-center gap-4 z-[110] md:hidden relative">
          <div className="flex items-center gap-5">
            <button
              onClick={(e) => { e.stopPropagation(); handlePrevPage(); }}
              onDoubleClick={(e) => e.stopPropagation()}
              disabled={currentPage === 0}
              className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
            >
              <ChevronLeft className="w-5 h-5 pointer-events-none" />
            </button>
            <div className="px-4 py-1.5 bg-stone-800/10 rounded-none font-mono text-[10px] text-stone-600 tracking-widest uppercase pointer-events-none">
              {currentPage === 0 ? "Cover" : `P. ${currentPage}`}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); handleNextPage(); }}
              onDoubleClick={(e) => e.stopPropagation()}
              disabled={currentPage === totalSheets - 1}
              className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
            >
              <ChevronRight className="w-5 h-5 pointer-events-none" />
            </button>
          </div>
        </div>

        {/* Floating Close Button */}
        <button 
          onClick={() => { playFeedback(); onClose(); }}
          onDoubleClick={(e) => e.stopPropagation()}
          className="absolute top-8 right-8 md:right-12 p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md z-[110]"
        >
          <X className="w-5 h-5" />
        </button>
      </main>
    </motion.div>
  );
}
