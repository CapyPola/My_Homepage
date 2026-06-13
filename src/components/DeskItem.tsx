import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { DeskItem as DeskItemType } from '../types';

interface DeskItemProps {
  item: DeskItemType;
  offset: { x: number; y: number };
  onOffsetChange: (newOffset: { x: number; y: number }) => void;
  onPhysicsDataLoad?: (data: { 
    bounds: { minX: number, maxX: number, minY: number, maxY: number },
    hitMask: boolean[][],
    edgePoints: { x: number, y: number }[],
    aspectRatio: number
  }) => void;
  onSingleClick: () => void;
  onDoubleClick: () => void;
  isRecordPlaying?: boolean;
  constraintsRef?: React.RefObject<HTMLDivElement | null>;
  key?: React.Key;
}

interface PixelBounds {
  data: Uint8ClampedArray;
  width: number;
  height: number;
  minXFract: number;
  maxXFract: number;
  minYFract: number;
  maxYFract: number;
}

export default function DeskItem({ 
  item, 
  offset: propOffset,
  onOffsetChange,
  onPhysicsDataLoad,
  onSingleClick, 
  onDoubleClick, 
  isRecordPlaying = false, 
  constraintsRef 
}: DeskItemProps) {
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);

  // Responsive mobile scaling
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const currentWidth = isMobile ? `calc(${item.width} * 0.72)` : item.width;

  // Determine if it is a transparent emblem asset (all 4 main items with alpha silhouettes)
  const isTransparent = true;

  const defaultFilter = isTransparent ? "drop-shadow(0 2px 4px rgba(0,0,0,0.12))" : "none";
  const hoverFilter = isTransparent ? "drop-shadow(0 5px 8px rgba(0,0,0,0.18))" : "none";
  const dragFilter = isTransparent ? "drop-shadow(0 1px 2px rgba(0,0,0,0.06))" : "none";

  const defaultBoxShadow = "none";
  const hoverBoxShadow = "none";
  const dragBoxShadow = "none";

  const containerRef = useRef<HTMLDivElement>(null);
  const [pointerOpaque, setPointerOpaque] = useState(true);
  const [pixelData, setPixelData] = useState<PixelBounds | null>(null);

  // Drag and Physics tracking refs
  const dragStartPointer = useRef({ x: 0, y: 0 });
  const dragStartOffset = useRef({ x: 0, y: 0 });
  
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const offsetRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const lastTimeRef = useRef(performance.now());
  const physicsFrameId = useRef<number | null>(null);
  const hasMovedRef = useRef(false);
  const lastTapRef = useRef<number>(0);

  // Keep our local coordinates synchronized with props.offset from parent collision solver
  useEffect(() => {
    setOffset(propOffset);
    offsetRef.current = propOffset;
  }, [propOffset]);

  // Parse transparency map and find active content bounding rectangle on load
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = item.imageUrl;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const scaleWidth = 200; // Increased resolution for better precision
        const scaleHeight = Math.round((img.height / img.width) * scaleWidth);
        canvas.width = scaleWidth;
        canvas.height = scaleHeight;
        
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(img, 0, 0, scaleWidth, scaleHeight);
          const imgData = ctx.getImageData(0, 0, scaleWidth, scaleHeight);
          
          // Find boundary pixels
          let minXPixel = scaleWidth - 1;
          let maxXPixel = 0;
          let minYPixel = scaleHeight - 1;
          let maxYPixel = 0;
          let hasOpaque = false;

          // Generate hitMask (boolean grid) and Sample Edge Points
          const hitMask: boolean[][] = [];
          const edgePoints: { x: number, y: number }[] = [];
          
          const ALPHA_THRESHOLD = 60; // Strict threshold to ignore shadows/soft edges

          for (let y = 0; y < scaleHeight; y++) {
            const row: boolean[] = [];
            for (let x = 0; x < scaleWidth; x++) {
              const idx = (y * scaleWidth + x) * 4;
              const alpha = imgData.data[idx + 3];
              const isOpaque = alpha > ALPHA_THRESHOLD;
              row.push(isOpaque);

              if (isOpaque) {
                hasOpaque = true;
                if (x < minXPixel) minXPixel = x;
                if (x > maxXPixel) maxXPixel = x;
                if (y < minYPixel) minYPixel = y;
                if (y > maxYPixel) maxYPixel = y;
                
                // Identify edges (is opaque and has a transparent neighbor)
                let isEdge = false;
                if (x === 0 || x === scaleWidth - 1 || y === 0 || y === scaleHeight - 1) {
                  isEdge = true;
                } else {
                  const leftIdx = (y * scaleWidth + (x - 1)) * 4 + 3;
                  const rightIdx = (y * scaleWidth + (x + 1)) * 4 + 3;
                  const topIdx = ((y - 1) * scaleWidth + x) * 4 + 3;
                  const bottomIdx = ((y + 1) * scaleWidth + x) * 4 + 3;
                  if (imgData.data[leftIdx] < ALPHA_THRESHOLD || imgData.data[rightIdx] < ALPHA_THRESHOLD || imgData.data[topIdx] < ALPHA_THRESHOLD || imgData.data[bottomIdx] < ALPHA_THRESHOLD) {
                    isEdge = true;
                  }
                }
                
                if (isEdge) {
                  // Push normalized coordinates (-0.5 to 0.5)
                  edgePoints.push({
                    x: x / scaleWidth - 0.5,
                    y: y / scaleHeight - 0.5
                  });
                }
              }
            }
            hitMask.push(row);
          }

          if (!hasOpaque) {
            minXPixel = 0;
            maxXPixel = scaleWidth - 1;
            minYPixel = 0;
            maxYPixel = scaleHeight - 1;
          }

          // Sub-sample edge points to keep physics fast (~400 points max for high res)
          let finalEdgePoints = edgePoints;
          if (edgePoints.length > 400) {
            const step = Math.floor(edgePoints.length / 400);
            finalEdgePoints = edgePoints.filter((_, i) => i % step === 0);
          }

          setPixelData({
            data: imgData.data,
            width: scaleWidth,
            height: scaleHeight,
            minXFract: minXPixel / scaleWidth,
            maxXFract: maxXPixel / scaleWidth,
            minYFract: minYPixel / scaleHeight,
            maxYFract: maxYPixel / scaleHeight
          });

          if (onPhysicsDataLoad) {
            onPhysicsDataLoad({
              bounds: {
                minX: minXPixel / scaleWidth,
                maxX: maxXPixel / scaleWidth,
                minY: minYPixel / scaleHeight,
                maxY: maxYPixel / scaleHeight
              },
              hitMask,
              edgePoints: finalEdgePoints,
              aspectRatio: img.height / img.width
            });
          }
        }
      } catch (err) {
        console.warn("CORS or canvas initialization restricted for item:", item.id, err);
      }
    };
  }, [item.imageUrl, item.id]);

  const checkPixelOpaque = (clientX: number, clientY: number): boolean => {
    if (!pixelData || !containerRef.current) {
      return true;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = (clientX - rect.left) / rect.width;
    const relativeY = (clientY - rect.top) / rect.height;
    
    const xPct = Math.max(0, Math.min(1, relativeX));
    const yPct = Math.max(0, Math.min(1, relativeY));
    
    const canvasX = Math.floor(xPct * (pixelData.width - 1));
    const canvasY = Math.floor(yPct * (pixelData.height - 1));
    
    const index = (canvasY * pixelData.width + canvasX) * 4;
    const alpha = pixelData.data[index + 3];
    
    return alpha > 50; // Tighter alpha threshold for sharper interaction edges
  };

  const checkPixelInBounds = (clientX: number, clientY: number): boolean => {
    if (!containerRef.current) return false;
    const rect = containerRef.current.getBoundingClientRect();
    return (
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom
    );
  };

  useEffect(() => {
    const handleGlobalMove = (e: PointerEvent) => {
      if (!containerRef.current || isDraggingRef.current) return;
      
      const inBounds = checkPixelInBounds(e.clientX, e.clientY);
      if (!inBounds) {
        setPointerOpaque(false);
        return;
      }
      
      const isOpaque = checkPixelOpaque(e.clientX, e.clientY);
      setPointerOpaque(isOpaque);
    };

    const handleGlobalDown = (e: PointerEvent) => {
      if (!containerRef.current || isDraggingRef.current) return;
      const inBounds = checkPixelInBounds(e.clientX, e.clientY);
      if (inBounds) {
        const isOpaque = checkPixelOpaque(e.clientX, e.clientY);
        setPointerOpaque(isOpaque);
      }
    };

    window.addEventListener('pointermove', handleGlobalMove, { passive: true });
    window.addEventListener('pointerdown', handleGlobalDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleGlobalMove);
      window.removeEventListener('pointerdown', handleGlobalDown);
    };
  }, [pixelData]);

  // Keep screen clamping up to date on window resize
  useEffect(() => {
    const clampOnResize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate current effective scaled dimensions
      const scale = isDragging ? 1.08 : 1.0; 
      const effectiveWidth = rect.width / (isDragging ? 1.08 : 1.0); 
      const effectiveHeight = rect.height / (isDragging ? 1.08 : 1.0);

      const defaultLeft = (rect.left + rect.width / 2) - offsetRef.current.x;
      const defaultTop = (rect.top + rect.height / 2) - offsetRef.current.y;

      // Strict clamping: allow items to move anywhere in the viewport,
      // but ensure no OPAQUE part leaves the screen
      let minX, maxX, minY, maxY;

      if (pixelData) {
        minX = -defaultLeft + rect.width * (0.5 - pixelData.minXFract);
        maxX = window.innerWidth - defaultLeft + rect.width * (0.5 - pixelData.maxXFract);
        minY = -defaultTop + rect.height * (0.5 - pixelData.minYFract);
        maxY = window.innerHeight - defaultTop + rect.height * (0.5 - pixelData.maxYFract);
      } else {
        minX = -defaultLeft + rect.width * 0.5;
        maxX = window.innerWidth - defaultLeft - rect.width * 0.5;
        minY = -defaultTop + rect.height * 0.5;
        maxY = window.innerHeight - defaultTop - rect.height * 0.5;
      }

      const clampedX = Math.max(minX, Math.min(maxX, offsetRef.current.x));
      const clampedY = Math.max(minY, Math.min(maxY, offsetRef.current.y));

      setOffset({ x: clampedX, y: clampedY });
      offsetRef.current = { x: clampedX, y: clampedY };
      onOffsetChange({ x: clampedX, y: clampedY });
    };

    window.addEventListener('resize', clampOnResize);
    clampOnResize(); // Run once on mount to ensure initial placement is valid
    return () => window.removeEventListener('resize', clampOnResize);
  }, [pixelData]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Tighter interaction area: alpha threshold increased to 50 for sharper edges
    const isOpaque = checkPixelOpaque(e.clientX, e.clientY);
    if (!isOpaque) return;

    e.preventDefault();
    setIsDragging(true);
    isDraggingRef.current = true;
    hasMovedRef.current = false;

    dragStartPointer.current = { x: e.clientX, y: e.clientY };
    dragStartOffset.current = { x: offset.x, y: offset.y };

    if (physicsFrameId.current) {
      cancelAnimationFrame(physicsFrameId.current);
    }

    velocityRef.current = { x: 0, y: 0 };
    lastTimeRef.current = performance.now();

    (e.currentTarget as any).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - dragStartPointer.current.x;
    const dy = e.clientY - dragStartPointer.current.y;

    const dist = Math.sqrt(dx ** 2 + dy ** 2);
    if (dist > 3) {
      hasMovedRef.current = true;
    }

    const cx = dragStartOffset.current.x + dx;
    const cy = dragStartOffset.current.y + dy;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const defaultLeft = (rect.left + rect.width/2) - offsetRef.current.x;
      const defaultTop = (rect.top + rect.height/2) - offsetRef.current.y;

      let minX, maxX, minY, maxY;
      if (pixelData) {
        minX = -defaultLeft + rect.width * (0.5 - pixelData.minXFract);
        maxX = window.innerWidth - defaultLeft + rect.width * (0.5 - pixelData.maxXFract);
        minY = -defaultTop + rect.height * (0.5 - pixelData.minYFract);
        maxY = window.innerHeight - defaultTop + rect.height * (0.5 - pixelData.maxYFract);
      } else {
        minX = -defaultLeft + rect.width * 0.5;
        maxX = window.innerWidth - defaultLeft - rect.width * 0.5;
        minY = -defaultTop + rect.height * 0.5;
        maxY = window.innerHeight - defaultTop - rect.height * 0.5;
      }

      const clampedX = Math.max(minX, Math.min(maxX, cx));
      const clampedY = Math.max(minY, Math.min(maxY, cy));

      const now = performance.now();
      const dt = now - lastTimeRef.current;
      if (dt > 0) {
        velocityRef.current.x = (clampedX - offsetRef.current.x) / (dt / 1000);
        velocityRef.current.y = (clampedY - offsetRef.current.y) / (dt / 1000);
      }
      lastTimeRef.current = now;

      setOffset({ x: clampedX, y: clampedY });
      offsetRef.current = { x: clampedX, y: clampedY };
      onOffsetChange({ x: clampedX, y: clampedY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    (e.currentTarget as any).releasePointerCapture(e.pointerId);
    setIsDragging(false);
    isDraggingRef.current = false;

    if (!hasMovedRef.current) {
      const now = Date.now();
      const DOUBLE_TAP_TIMEOUT = 350;
      
      if (now - lastTapRef.current < DOUBLE_TAP_TIMEOUT) {
        // Second tap detected - treat as double click
        onDoubleClick();
        lastTapRef.current = 0;
      } else {
        // First tap detected - treat as single click
        onSingleClick();
        lastTapRef.current = now;
      }
      return;
    }

    // Start physical bouncing animation ticks
    let lastTick = performance.now();
    const tick = (now: number) => {
      if (isDraggingRef.current) return;
      const dt = Math.min(0.04, (now - lastTick) / 1000);
      lastTick = now;

      const damping = 6.0; // Significant friction to minimize coasting
      velocityRef.current.x *= Math.exp(-damping * dt);
      velocityRef.current.y *= Math.exp(-damping * dt);

      let vx = velocityRef.current.x;
      let vy = velocityRef.current.y;

      let nextX = offsetRef.current.x + vx * dt;
      let nextY = offsetRef.current.y + vy * dt;

      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const defaultLeft = (rect.left + rect.width/2) - offsetRef.current.x;
        const defaultTop = (rect.top + rect.height/2) - offsetRef.current.y;

        let minX, maxX, minY, maxY;
        if (pixelData) {
          minX = -defaultLeft + rect.width * (0.5 - pixelData.minXFract);
          maxX = window.innerWidth - defaultLeft + rect.width * (0.5 - pixelData.maxXFract);
          minY = -defaultTop + rect.height * (0.5 - pixelData.minYFract);
          maxY = window.innerHeight - defaultTop + rect.height * (0.5 - pixelData.maxYFract);
        } else {
          minX = -defaultLeft + rect.width * 0.5;
          maxX = window.innerWidth - defaultLeft - rect.width * 0.5;
          minY = -defaultTop + rect.height * 0.5;
          maxY = window.innerHeight - defaultTop - rect.height * 0.5;
        }

        const bounceCoeff = 0.25; // Gentle rebound elasticity coefficient

        if (nextX <= minX && velocityRef.current.x < 0) {
          nextX = minX;
          velocityRef.current.x = -velocityRef.current.x * bounceCoeff;
        } else if (nextX >= maxX && velocityRef.current.x > 0) {
          nextX = maxX;
          velocityRef.current.x = -velocityRef.current.x * bounceCoeff;
        }

        if (nextY <= minY && velocityRef.current.y < 0) {
          nextY = minY;
          velocityRef.current.y = -velocityRef.current.y * bounceCoeff;
        } else if (nextY >= maxY && velocityRef.current.y > 0) {
          nextY = maxY;
          velocityRef.current.y = -velocityRef.current.y * bounceCoeff;
        }
      }

      offsetRef.current = { x: nextX, y: nextY };
      setOffset({ x: nextX, y: nextY });
      onOffsetChange({ x: nextX, y: nextY });

      const speed = Math.sqrt(velocityRef.current.x ** 2 + velocityRef.current.y ** 2);
      if (speed > 8) {
        physicsFrameId.current = requestAnimationFrame(tick);
      } else {
        velocityRef.current = { x: 0, y: 0 };
      }
    };

    physicsFrameId.current = requestAnimationFrame(tick);
  };

  const getShapeClasses = () => {
    switch (item.id) {
      case 'vinyl':
      case 'emblem':
      case 'emblem2':
      case 'polaroidgo':
      case 'lomography':
      case 'sx70':
      case 'kodak400':
      case 'polaroid180':
      case 'computer':
        return 'bg-transparent';
      case 'coffee':
        return 'rounded-full ring-2 ring-neutral-200/20 border border-stone-300 overflow-hidden';
      case 'polaroid':
        return 'bg-white p-2 pb-6 border border-stone-200 rounded-xs';
      case 'notebook':
        return 'rounded-md border border-stone-800/20';
      case 'camera':
        return 'rounded-lg border border-stone-850/40';
      case 'film':
      default:
        return 'rounded border border-stone-800/15';
    }
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      whileHover={{ 
        scale: 1.05,
        boxShadow: hoverBoxShadow,
        filter: hoverFilter
      }}
      initial={{ 
        rotate: item.rotation,
        scale: 1,
        filter: defaultFilter,
        boxShadow: defaultBoxShadow
      }}
      animate={{
        rotate: item.rotation,
        scale: isDragging ? 1.08 : 1,
        filter: isDragging ? dragFilter : defaultFilter,
        boxShadow: isDragging ? dragBoxShadow : defaultBoxShadow
      }}
      transition={{ 
        type: "spring",
        stiffness: 150,
        damping: 32,
        mass: 1.0
      }}
      className="absolute cursor-grab active:cursor-grabbing select-none group touch-none overflow-visible"
      style={{ 
        width: currentWidth,
        left: `${item.defaultX}%`,
        top: `${item.defaultY}%`,
        marginLeft: `calc(-1 * (${currentWidth}) / 2)`,
        marginTop: `calc(-1 * (${currentWidth}) * ${item.dynamicAspectRatio || 1} / 2)`,
        x: offset.x,
        y: offset.y,
        pointerEvents: pointerOpaque ? 'auto' : 'none'
      }}
    >
      <div 
        className={`relative w-full ${
          item.id === 'polaroidgo' || item.id === 'lomography' || item.id === 'sx70' || item.id === 'vinyl' || item.id === 'kodak400' || item.id === 'computer' || item.id === 'polaroid180' ? 'aspect-auto h-auto' : 'aspect-square'
        } ${getShapeClasses()}`}
      >
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          referrerPolicy="no-referrer"
          className={`w-full h-full select-none pointer-events-none ${
            item.id === 'polaroidgo' || item.id === 'lomography' || item.id === 'sx70' || item.id === 'vinyl' || item.id === 'kodak400' || item.id === 'computer' || item.id === 'polaroid180' ? 'object-contain' : 'object-cover'
          } ${
            item.id === 'vinyl' && isRecordPlaying ? 'animate-spin' : ''
          }`}
          style={{ 
            animationDuration: item.id === 'vinyl' ? '12s' : '0s',
          }}
        />
      </div>
    </motion.div>
  );
}
