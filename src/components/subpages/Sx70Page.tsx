import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, BookOpen, Layers, Edit2, Info } from 'lucide-react';

/* =========================================================================================
   📊 PHOTO ALBUM CUSTOMIZATION REGION (照片自定义区域)
   =========================================================================================
   Here is the unified list of photographs for the Polaroid SX-70 3D Album.
   You can easily edit, delete, or append more memories into this array. 
   
   Each photo object contains:
     1. url: The absolute image link (supports Unsplash, custom CDN, or local paths)
     2. caption: Cursive handwritten text displayed on the lower edge of the Polaroid board.
     3. info: Optional historical timestamp or geographic coordinates.

   📌 修改与添加照片说明：
   本相册支持动态计算与无限翻页，您只需在下方数组中添加、删除或修改对象。
   每一项会完美化身成 3D 相册书的一页纸面。
   ========================================================================================= */
const PHOTOS = [
  { url: "https://bu.dusays.com/2026/01/21/6970efa67bcbb.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa676419.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa67bcaa.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa6795bf.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa66de1e.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa676aad.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa66d689.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa6720bd.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efa66fc3d.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90be199.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90a02d7.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90bd850.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90b2340.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90bf772.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90bb839.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef90a31f0.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef9097e44.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d3ea3f.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d33962.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d41520.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d39116.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d33407.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d34387.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d085c9.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d17db5.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef7d08ac9.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef5f00530.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef5ef1c3f.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef5da04d7.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef5da8a0c.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef5d9e62e.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970ef5d890a6.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb8a0404.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb891e95.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb88dd77.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb875405.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb872683.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb854bc3.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970eeb854b9c.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e4859d917.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e48598a57.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e48593242.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e48598be8.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e485844dd.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e4858440d.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e48584f60.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970e48584eec.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257d4ed2.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257bbb79.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/21/6970efbbedff0.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257d6781.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257c9d1e.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257da8f1.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257d9d3f.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257bc6f1.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257cb88b.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257c7429.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a276d539c.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a2767f01e.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a27677b83.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a257d92bb.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a2771a4c4.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a2770839a.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a276e475d.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a276e0318.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28a361c1.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28aa2e5f.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28ab0404.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28ace216.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28adda51.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28adda03.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c326e5.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28adeb5c.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28adba78.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a28adda1f.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c54bfc.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c4a846.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c448c0.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c3d8b2.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a302c31fa.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c592a8.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c5d586.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/22/6971a29c32bf4.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697783e160a14.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/25/6975e4aa24c18.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/25/6975e4aa24c6d.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/6977850b6602f.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/6977858242a18.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/6977858242a73.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785824ab11.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/6977858246fc2.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785824c40a.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/6977858251066.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca3bb9b.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca3f4d7.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca3db2b.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca40b14.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca3f872.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca35921.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785caab77c.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785dc26752.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/697785ca3bc36.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e4821bff.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e4831f25.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e482fc31.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e4823308.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e48322a8.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e482dea6.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e483a808.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e48226f2.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e4826a29.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e7099f53.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e709e70e.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e708741a.jpg", caption: "Snapshot // SX-70 Series" },
  { url: "https://bu.dusays.com/2026/01/26/69778e482bb2e.jpg", caption: "Snapshot Final" }
];

interface Sx70PageProps {
  key?: string;
  onClose: () => void;
  playFeedback: () => void;
}

export default function Sx70Page({ onClose, playFeedback }: Sx70PageProps) {
  const [currentPage, setCurrentPage] = useState(0); // 0 is cover, 1..totalSheets-1 are pages inside
  const [scale, setScale] = useState(1);
  const [hoverRot, setHoverRot] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false); // Use state instead of ref for transition control
  const containerRef = useRef<HTMLDivElement>(null);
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
  const totalSheets = Math.ceil((PHOTOS.length + 1) / 2) + 1; 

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

  const handleMouseMove = (e: React.MouseEvent) => {
    setIsHovering(true);
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    // Track relative to the entire screen for a better 'immersion'
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    const multiplier = isOpen ? 6 : 12;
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

  // Dynamic book container scaling for narrow/mobile screens to prevent overflow
  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      
      // Calculate scale based on both width (840px book spread + padding) and height (530px book + buttons)
      const targetWidth = isOpen ? 1000 : 600; // Extra room for side buttons on desktop
      const targetHeight = 680;
      
      const scaleW = vw / targetWidth;
      const scaleH = vh / targetHeight;
      
      const computedScale = Math.min(1.0, scaleW, scaleH);
      setScale(computedScale * 0.95);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.01)',
        backdropFilter: 'blur(16px) saturate(160%)',
        WebkitBackdropFilter: 'blur(16px) saturate(160%)'
      }}
      className="fixed inset-0 z-50 text-stone-850 flex flex-col items-center justify-center overflow-hidden cursor-default select-none transition-all duration-300"
    >
      {/* Primary 3D Interaction Stage */}
      <main 
        ref={containerRef}
        className="relative w-full h-full flex flex-col items-center justify-center p-4"
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => {
          moveDrag(e.clientX);
        }}
        onMouseUp={(e) => endDrag(e.clientX)}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={(e) => endDrag(e.changedTouches[0].clientX)}
      >
        {/* Book Container with Side Buttons on Desktop Screen */}
        <div className="relative flex items-center gap-4 md:gap-12 lg:gap-24">
          
          {/* Desktop Left Nav Button */}
          {isOpen && (
            <button
              onClick={(e) => { e.stopPropagation(); handlePrevPage(); }}
              className="hidden md:flex w-12 h-12 items-center justify-center p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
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
              transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          >
            <div 
              onClick={handleBookClick}
              className="relative h-[530px] cursor-pointer"
              style={{
                width: "840px",
                transformStyle: "preserve-3d",
                transform: isOpen 
                  ? `rotateX(${hoverRot.x + 5}deg) rotateY(${hoverRot.y}deg) rotateZ(0deg)` 
                  : `rotateX(${hoverRot.x}deg) rotateY(${hoverRot.y}deg) rotateZ(0deg) translateX(-205px)`,
                transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform"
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

              {/* 3D Sheets with Windowing for Performance */}
              {Array.from({ length: totalSheets }).map((_, sheetIdx) => {
                // Optimization: Only render sheets near the current page, or covers
                // This prevents crashes on mobile due to too many 3D layers
                const isNearCurrent = Math.abs(sheetIdx - currentPage) <= 6; // Increased buffer for smoother transition visibility
                const isCover = sheetIdx === 0 || sheetIdx === totalSheets - 1;
                
                if (!isNearCurrent && !isCover) {
                  // For far away sheets, we render a thin stack representation 
                  const isVisibleInStack = sheetIdx % 8 === 0;
                  if (!isVisibleInStack) return null;
                }

                const isFlipped = sheetIdx < currentPage;
                const zIndex = isFlipped ? sheetIdx : totalSheets - sheetIdx;
                const angle = isFlipped ? -180 : 0;
                const thicknessFactor = 0.35; 
                const thicknessZ = isFlipped ? -(sheetIdx * thicknessFactor) : ((totalSheets - sheetIdx) * thicknessFactor);

                return (
                  <div
                    key={sheetIdx}
                    className="absolute top-0 bottom-0 w-[412px]"
                    style={{
                      left: "420px",
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      zIndex: zIndex,
                      transform: `rotateY(${angle}deg) translateZ(${thicknessZ}px) rotateY(${!isOpen ? -0.3 * (totalSheets - sheetIdx) : 0}deg)`,
                      transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                      willChange: "transform"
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
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Right Nav Button */}
          {isOpen && (
            <button
              onClick={(e) => { e.stopPropagation(); handleNextPage(); }}
              className="hidden md:flex w-12 h-12 items-center justify-center p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
              style={{ transform: `scale(${1/scale})` }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Removed redundant standalone shadows */}

        {/* Mobile / Tablet Controls (Visible when small screen) */}
        <div className="mt-12 flex flex-col items-center gap-4 z-20 md:hidden">
          <div className="flex items-center gap-5">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="px-4 py-1.5 bg-stone-800/10 rounded-none font-mono text-[10px] text-stone-600 tracking-widest uppercase">
              {currentPage === 0 ? "Cover" : `P. ${currentPage}`}
            </div>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalSheets - 1}
              className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Floating Close Button */}
        <button 
          onClick={() => { playFeedback(); onClose(); }}
          className="absolute top-8 right-8 md:right-12 p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md z-50"
        >
          <X className="w-5 h-5" />
        </button>
      </main>
    </motion.div>
  );
}

function renderPageContent(
  sheetIdx: number, 
  side: "front" | "back", 
  totalSheets: number
): React.ReactNode {
  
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
      {isInsideCover && (
        <div className="absolute inset-4 border border-white/5 rounded-lg pointer-events-none" />
      )}
      {photo ? (
        <div className="w-full h-full flex flex-col items-center justify-center">
          {/* Pure Image View with subtle depth shadow */}
          <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none">
            <img 
              src={photo.url} 
              alt={photo.caption}
              className="max-w-full max-h-full object-contain shadow-[0_4px_16px_rgba(0,0,0,0.3)] select-none pointer-events-none"
              loading="lazy"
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
}
