import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { DeskItem as DeskItemType } from '../types';

interface DeskItemProps {
  item: DeskItemType;
  offset: { x: number; y: number };
  onOffsetChange: (newOffset: { x: number; y: number }) => void;
  onDragStateChange?: (isDragging: boolean) => void;
  onRelease?: (velocity: { x: number, y: number }) => void;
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
  offset,
  onOffsetChange,
  onDragStateChange,
  onRelease,
  onPhysicsDataLoad,
  onSingleClick, 
  onDoubleClick, 
  isRecordPlaying = false, 
  constraintsRef 
}: DeskItemProps) {
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);

  // Responsive mobile scaling
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  const currentWidth = isMobile ? `calc(${item.width} * 0.72)` : item.width;

  // Determine if it is a transparent emblem asset
  const isTransparent = true;

  // CPU/GPU optimization for mobile to eliminate drag trail / ghosting (拖影)
  const defaultFilter = isMobile ? "none" : (isTransparent ? "drop-shadow(0 2px 4px rgba(0,0,0,0.12))" : "none");
  const hoverFilter = isMobile ? "none" : (isTransparent ? "drop-shadow(0 5px 8px rgba(0,0,0,0.18))" : "none");
  const dragFilter = isMobile ? "none" : (isTransparent ? "drop-shadow(0 1px 2px rgba(0,0,0,0.06))" : "none");

  const containerRef = useRef<HTMLDivElement>(null);
  const [pointerOpaque, setPointerOpaque] = useState(true);
  const [pixelData, setPixelData] = useState<PixelBounds | null>(null);

  // Drag tracking refs
  const dragStartPointer = useRef({ x: 0, y: 0 });
  const dragStartOffset = useRef({ x: 0, y: 0 });
  
  const velocityRef = useRef({ x: 0, y: 0 });
  const lastTimeRef = useRef(performance.now());
  const hasMovedRef = useRef(false);
  const lastTapRef = useRef<number>(0);

  // Parse transparency map and find active content bounding rectangle on load
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = item.imageUrl;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const scaleWidth = 100; // Lower resolution for faster loading
        const scaleHeight = Math.round((img.height / img.width) * scaleWidth);
        canvas.width = scaleWidth;
        canvas.height = scaleHeight;
        
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(img, 0, 0, scaleWidth, scaleHeight);
          const imgData = ctx.getImageData(0, 0, scaleWidth, scaleHeight);
          
          let minXPixel = scaleWidth - 1;
          let maxXPixel = 0;
          let minYPixel = scaleHeight - 1;
          let maxYPixel = 0;
          let hasOpaque = false;

          const hitMask: boolean[][] = [];
          const edgePoints: { x: number, y: number }[] = [];
          const ALPHA_THRESHOLD = 20; // More sensitive for edges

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
            minXPixel = 0; maxXPixel = scaleWidth - 1; minYPixel = 0; maxYPixel = scaleHeight - 1;
          }

          // Robust perimeter extraction: Find the first opaque pixel and follow the boundary
          const boundary: { x: number, y: number }[] = [];
          const visited = new Set<string>();

          // Find start point (first opaque pixel from top)
          let startX = -1, startY = -1;
          outer: for (let y = 0; y < scaleHeight; y++) {
            for (let x = 0; x < scaleWidth; x++) {
              if (hitMask[y][x]) {
                startX = x; startY = y; break outer;
              }
            }
          }

          if (startX !== -1) {
            let cx = startX, cy = startY;
            let dx = 0, dy = 1; // Initial search direction
            
            // Moore Neighborhood contest
            for (let i = 0; i < 2000; i++) {
              boundary.push({ x: cx / scaleWidth - 0.5, y: cy / scaleHeight - 0.5 });
              visited.add(`${cx},${cy}`);

              // Scan neighbors clockwise to find next boundary pixel
              let found = false;
              const dirs = [[0,1], [1,1], [1,0], [1,-1], [0,-1], [-1,-1], [-1,0], [-1,1]];
              
              // Find starting index in dirs based on current movement
              let startDirIdx = 0;
              for(let j=0; j<8; j++) if(dirs[j][0] === dx && dirs[j][1] === dy) { startDirIdx = j; break; }

              for (let j = 0; j < 8; j++) {
                const idx = (startDirIdx + j + 5) % 8; // Look background-left first
                const nx = cx + dirs[idx][0];
                const ny = cy + dirs[idx][1];
                
                if (nx >= 0 && nx < scaleWidth && ny >= 0 && ny < scaleHeight && hitMask[ny][nx]) {
                  cx = nx; cy = ny;
                  dx = dirs[idx][0]; dy = dirs[idx][1];
                  found = true;
                  break;
                }
              }

              if (!found || (cx === startX && cy === startY && boundary.length > 3)) break;
            }
          }

          let finalEdgePoints = boundary;
          if (finalEdgePoints.length > 120) {
            const step = Math.floor(finalEdgePoints.length / 120);
            finalEdgePoints = finalEdgePoints.filter((_, i) => i % step === 0);
          }

          setPixelData({
            data: imgData.data, width: scaleWidth, height: scaleHeight,
            minXFract: minXPixel / scaleWidth, maxXFract: maxXPixel / scaleWidth,
            minYFract: minYPixel / scaleHeight, maxYFract: maxYPixel / scaleHeight
          });

          if (onPhysicsDataLoad) {
            onPhysicsDataLoad({
              bounds: { minX: minXPixel / scaleWidth, maxX: maxXPixel / scaleWidth, minY: minYPixel / scaleHeight, maxY: maxYPixel / scaleHeight },
              hitMask,
              edgePoints: finalEdgePoints,
              aspectRatio: img.height / img.width
            });
          }
        }
      } catch (err) {}
    };
  }, [item.imageUrl, item.id]);

  const checkPixelOpaque = (clientX: number, clientY: number): boolean => {
    if (!pixelData || !containerRef.current) return true;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Get center of the element in screen coordinates
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Vector from center to click point
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    
    // Rotate point back by -item.rotation
    const rad = (-item.rotation * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;
    
    // Evaluate actual dimensions instead of parsing strings
    const w = containerRef.current.offsetWidth;
    const h = containerRef.current.offsetHeight;
    
    if (w === 0 || h === 0) return true;

    const xPct = (localX / w) + 0.5;
    const yPct = (localY / h) + 0.5;
    
    if (xPct < 0 || xPct > 1 || yPct < 0 || yPct > 1) return false;
    
    const canvasX = Math.floor(xPct * (pixelData.width - 1));
    const canvasY = Math.floor(yPct * (pixelData.height - 1));
    const index = (canvasY * pixelData.width + canvasX) * 4;
    const alpha = pixelData.data[index + 3];
    return alpha > 10; // Very lenient threshold for small items
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const isOpaque = checkPixelOpaque(e.clientX, e.clientY);
    if (!isOpaque) return;

    e.preventDefault();
    setIsDragging(true);
    isDraggingRef.current = true;
    onDragStateChange?.(true);
    hasMovedRef.current = false;

    dragStartPointer.current = { x: e.clientX, y: e.clientY };
    dragStartOffset.current = { x: offset.x, y: offset.y };
    
    velocityRef.current = { x: 0, y: 0 };
    lastTimeRef.current = performance.now();
    (e.currentTarget as any).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - dragStartPointer.current.x;
    const dy = e.clientY - dragStartPointer.current.y;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) hasMovedRef.current = true;

    const targetX = dragStartOffset.current.x + dx;
    const targetY = dragStartOffset.current.y + dy;

    onOffsetChange({ x: targetX, y: targetY });

    const now = performance.now();
    const dt = now - lastTimeRef.current;
    if (dt > 16) { // Sample velocity at ~60fps
      velocityRef.current.x = (targetX - offset.x) / (dt / 1000);
      velocityRef.current.y = (targetY - offset.y) / (dt / 1000);
      lastTimeRef.current = now;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    (e.currentTarget as any).releasePointerCapture(e.pointerId);
    setIsDragging(false);
    isDraggingRef.current = false;
    onDragStateChange?.(false);
    
    // Only apply inertia if movement was substantial
    if (hasMovedRef.current) {
      onRelease?.(velocityRef.current);
    } else {
      onRelease?.({ x: 0, y: 0 });
    }

    if (!hasMovedRef.current) {
      const now = Date.now();
      if (now - lastTapRef.current < 350) {
        onDoubleClick(); lastTapRef.current = 0;
      } else {
        onSingleClick(); lastTapRef.current = now;
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full h-full select-none flex items-center justify-center pointer-events-auto`}
    >
      <div 
        className={`relative w-full ${
          item.id === 'polaroidgo' || item.id === 'lomography' || item.id === 'sx70' || item.id === 'vinyl' || item.id === 'kodak400' || item.id === 'computer' || item.id === 'polaroid180' ? 'aspect-auto h-auto' : 'aspect-square'
        }`}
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
            filter: isDragging ? dragFilter : defaultFilter
          }}
        />
      </div>
    </div>
  );
}
