import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DeskItem as DeskItemType } from './types';
import DeskItemComponent from './components/DeskItem';

// Import subpage modules
import LomographyPage from './components/subpages/LomographyPage';
import Sx70Page from './components/subpages/Sx70Page';
import VinylPage from './components/subpages/VinylPage';
import ComputerPage from './components/subpages/ComputerPage';
import Polaroid180Page from './components/subpages/Polaroid180Page';

const STATIC_DESK_ITEMS: any[] = [
  {
    id: "polaroidgo",
    number: 1,
    name: "polaroidgo",
    title: "Polaroid Go",
    label: "Click to Rotate",
    imageUrl: "https://bu.dusays.com/2026/06/12/6a2beff37e0dd.png",
    defaultX: 25,
    defaultY: 50,
    rotation: -12,
    width: "140px", // Reduced dimensions by 1/3
    aspectRatio: "aspect-auto",
    accentColor: "border-stone-400",
    linkUrl: "https://bu.dusays.com/2026/06/12/6a2beff37e0dd.png"
  },
  {
    id: "lomography",
    number: 2,
    name: "lomography",
    title: "Lomography",
    label: "Click to Rotate",
    imageUrl: "https://bu.dusays.com/2026/06/14/6a2d8c218a1e6.png",
    defaultX: 42,
    defaultY: 50,
    rotation: 18,
    width: "80px", 
    aspectRatio: "aspect-auto",
    accentColor: "border-stone-400",
    linkUrl: "https://bu.dusays.com/2026/06/14/6a2d8c218a1e6.png"
  },
  {
    id: "sx70",
    number: 3,
    name: "sx70",
    title: "SX-70",
    label: "Click to Rotate",
    imageUrl: "https://bu.dusays.com/2026/06/12/6a2bf3838238b.png",
    defaultX: 58,
    defaultY: 50,
    rotation: 5,
    width: "176px", // Increased dimensions as requested
    aspectRatio: "aspect-auto",
    accentColor: "border-stone-400",
    linkUrl: "https://bu.dusays.com/2026/06/12/6a2bf3838238b.png"
  },
  {
    id: "vinyl",
    number: 4,
    name: "vinyl",
    title: "Vinyl",
    label: "Click to Rotate",
    imageUrl: "https://bu.dusays.com/2026/06/12/6a2bf510907a8.png",
    defaultX: 75,
    defaultY: 50,
    rotation: -8,
    width: "180px",
    aspectRatio: "aspect-auto",
    accentColor: "border-stone-400",
    linkUrl: "https://bu.dusays.com/2026/06/12/6a2bf510907a8.png"
  },
  {
    id: "kodak400",
    number: 5,
    name: "kodak400",
    title: "Kodak 400",
    label: "Film",
    imageUrl: "https://bu.dusays.com/2026/06/13/6a2cb4e9ef930.png",
    defaultX: 33,
    defaultY: 72,
    rotation: 12,
    width: "80px",
    aspectRatio: "aspect-auto",
    accentColor: "border-yellow-500",
    linkUrl: "https://bu.dusays.com/2026/06/13/6a2cb4e9ef930.png"
  },
  {
    id: "polaroid180",
    number: 7,
    name: "polaroid180",
    title: "Polaroid 180",
    label: "Professional",
    imageUrl: "https://bu.dusays.com/2026/06/14/6a2d8c22b1d18.png",
    defaultX: 20,
    defaultY: 75,
    rotation: 20,
    width: "170px", // Increased dimensions as requested
    aspectRatio: "aspect-auto",
    accentColor: "border-transparent",
    linkUrl: "https://bu.dusays.com/2026/06/14/6a2d8c22b1d18.png"
  },
  {
    id: "computer",
    number: 6,
    name: "computer",
    title: "Computer",
    label: "Workstation",
    imageUrl: "https://bu.dusays.com/2026/06/13/6a2cb4e7ec954.png",
    defaultX: 66,
    defaultY: 75,
    rotation: -5,
    width: "140px",
    aspectRatio: "aspect-auto",
    accentColor: "border-stone-600",
    linkUrl: "https://bu.dusays.com/2026/06/13/6a2cb4e7ec954.png"
  }
];

export default function App() {
  const constraintsRef = React.useRef<HTMLDivElement>(null);
  
  const [items, setItems] = useState<DeskItemType[]>(() => {
    // Generate distinct jittered grid positions to avoid overlapping on launch
    const columns = 3;
    const rows = 2;
    return STATIC_DESK_ITEMS.map((item, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      
      const baseX = 15 + col * 35;
      const baseY = 20 + row * 40;
      
      const jitterX = (Math.random() - 0.5) * 15;
      const jitterY = (Math.random() - 0.5) * 15;

      return {
        ...item,
        defaultX: Math.max(10, Math.min(90, baseX + jitterX)),
        defaultY: Math.max(10, Math.min(90, baseY + jitterY)),
        rotation: Math.round(Math.random() * 90) - 45,
        offsetX: 0,
        offsetY: 0
      };
    });
  });

  const [currentSubpage, setCurrentSubpage] = useState<'none' | 'photography' | 'sx70' | 'vinyl' | 'computer' | 'polaroid180'>('none');
  const [deskOwner] = useState("Alex Chen");

  // High-frequency collision solver to prevent item overlap
  useEffect(() => {
    const solveCollisions = () => {
      // Pause all physics calculations if an expensive subpage modal is open
      if (currentSubpage !== 'none') return;

      setItems(prevItems => {
        let changed = false;
        const newItems = prevItems.map(item => ({ ...item }));
        const containerWidth = window.innerWidth;
        const containerHeight = window.innerHeight;

        const getDim = (item: DeskItemType) => {
          const w = parseFloat(item.width);
          if (item.dynamicAspectRatio !== undefined) {
            return { w, h: w * item.dynamicAspectRatio };
          }
          if (item.aspectRatio?.includes('/')) {
            const parts = item.aspectRatio.match(/\[(\d+)\/(\d+)\]/);
            if (parts) return { w, h: w * (parseInt(parts[2]) / parseInt(parts[1])) };
          }
          return { w, h: w };
        };
        
        // Run several relaxation passes (increased for strict 100% precision)
        for (let pass = 0; pass < 10; pass++) {
          for (let i = 0; i < newItems.length; i++) {
            for (let j = i + 1; j < newItems.length; j++) {
              const a = newItems[i];
              const b = newItems[j];
              
              const posA = { 
                x: (a.defaultX / 100) * containerWidth + a.offsetX, 
                y: (a.defaultY / 100) * containerHeight + a.offsetY 
              };
              const posB = { 
                x: (b.defaultX / 100) * containerWidth + b.offsetX, 
                y: (b.defaultY / 100) * containerHeight + b.offsetY 
              };
              
              const dx = posB.x - posA.x;
              const dy = posB.y - posA.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              
                const getCorners = (item: DeskItemType, width: number, height: number, containerWidth: number, containerHeight: number) => {
                  const rad = (item.rotation * Math.PI) / 180;
                  const cos = Math.cos(rad);
                  const sin = Math.sin(rad);
                  const cx = (item.defaultX / 100) * containerWidth + item.offsetX;
                  const cy = (item.defaultY / 100) * containerHeight + item.offsetY;
                  const b = item.bounds || { minX: 0, maxX: 1, minY: 0, maxY: 1 };
                  const corners = [
                    { x: width * (b.minX - 0.5), y: height * (b.minY - 0.5) },
                    { x: width * (b.maxX - 0.5), y: height * (b.minY - 0.5) },
                    { x: width * (b.maxX - 0.5), y: height * (b.maxY - 0.5) },
                    { x: width * (b.minX - 0.5), y: height * (b.maxY - 0.5) },
                  ];
                  return corners.map(p => ({
                    x: cx + p.x * cos - p.y * sin,
                    y: cy + p.x * sin + p.y * cos
                  }));
                };

                const solveDetailedCollision = (a: DeskItemType, b: DeskItemType) => {
                  const dimA = getDim(a);
                  const dimB = getDim(b);
                  const wA = dimA.w; const hA = dimA.h;
                  const wB = dimB.w; const hB = dimB.h;

                  // 1. Broad Phase: OBB SAT Check
                  const cornersA = getCorners(a, wA, hA, containerWidth, containerHeight);
                  const cornersB = getCorners(b, wB, hB, containerWidth, containerHeight);

                  const getAxes = (corners: {x: number, y: number}[]) => {
                    const axes = [];
                    for (let i = 0; i < corners.length; i++) {
                      const p1 = corners[i];
                      const p2 = corners[(i + 1) % corners.length];
                      axes.push({ x: -(p2.y - p1.y), y: p2.x - p1.x });
                    }
                    return axes;
                  };

                  const project = (corners: {x: number, y: number}[], axis: {x: number, y: number}) => {
                    let min = Infinity; let max = -Infinity;
                    for (const p of corners) {
                      const dot = p.x * axis.x + p.y * axis.y;
                      if (dot < min) min = dot;
                      if (dot > max) max = dot;
                    }
                    return { min, max };
                  };

                  const axes = [...getAxes(cornersA), ...getAxes(cornersB)];
                  let minOverlap = Infinity;
                  let smallestAxis = { x: 0, y: 0 };

                  for (let axis of axes) {
                    const length = Math.sqrt(axis.x * axis.x + axis.y * axis.y);
                    axis.x /= length; axis.y /= length;
                    const projA = project(cornersA, axis);
                    const projB = project(cornersB, axis);
                    const overlap = Math.min(projA.max, projB.max) - Math.max(projA.min, projB.min);
                    if (overlap <= 0) return null;
                    if (overlap < minOverlap) {
                      minOverlap = overlap;
                      smallestAxis = axis;
                    }
                  }

                  // 2. Narrow Phase: Pixel-Perfect Point Testing (if data available)
                  if (a.edgePoints && a.hitMask && b.edgePoints && b.hitMask) {
                    const checkPointAgainstItem = (pWorld: {x: number, y: number}, item: DeskItemType, w: number, h: number) => {
                      const rad = (item.rotation * Math.PI) / 180;
                      const cos = Math.cos(-rad);
                      const sin = Math.sin(-rad);
                      const cx = (item.defaultX / 100) * containerWidth + item.offsetX;
                      const cy = (item.defaultY / 100) * containerHeight + item.offsetY;
                      
                      const lx = (pWorld.x - cx) * cos - (pWorld.y - cy) * sin;
                      const ly = (pWorld.x - cx) * sin + (pWorld.y - cy) * cos;
                      
                      const u = lx / w + 0.5;
                      const v = ly / h + 0.5;
                      
                      if (u >= 0 && u < 1 && v >= 0 && v < 1 && item.hitMask) {
                        const mask = item.hitMask;
                        const px = Math.floor(u * (mask[0].length));
                        const py = Math.floor(v * (mask.length));
                        return mask[py]?.[px] || false;
                      }
                      return false;
                    };

                    let collisionPoints = 0;
                    // Test some points from A against B
                    a.edgePoints.forEach(pLocal => {
                      const rad = (a.rotation * Math.PI) / 180;
                      const cos = Math.cos(rad);
                      const sin = Math.sin(rad);
                      const cx = (a.defaultX / 100) * containerWidth + a.offsetX;
                      const cy = (a.defaultY / 100) * containerHeight + a.offsetY;
                      const pWorld = {
                        x: cx + (pLocal.x * wA * cos - pLocal.y * hA * sin),
                        y: cy + (pLocal.x * wA * sin + pLocal.y * hA * cos)
                      };
                      if (checkPointAgainstItem(pWorld, b, wB, hB)) collisionPoints++;
                    });

                    // If zero points actually collided, it's a false positive from OBB
                    if (collisionPoints === 0) {
                      // Also check some of B against A
                      b.edgePoints.forEach(pLocal => {
                        const rad = (b.rotation * Math.PI) / 180;
                        const cos = Math.cos(rad);
                        const sin = Math.sin(rad);
                        const cx = (b.defaultX / 100) * containerWidth + b.offsetX;
                        const cy = (b.defaultY / 100) * containerHeight + b.offsetY;
                        const pWorld = {
                          x: cx + (pLocal.x * wB * cos - pLocal.y * hB * sin),
                          y: cy + (pLocal.x * wB * sin + pLocal.y * hB * cos)
                        };
                        if (checkPointAgainstItem(pWorld, a, wA, hA)) collisionPoints++;
                      });
                      if (collisionPoints === 0) return null;
                    }
                  }

                  const posA = { x: (a.defaultX / 100) * containerWidth + a.offsetX, y: (a.defaultY / 100) * containerHeight + a.offsetY };
                  const posB = { x: (b.defaultX / 100) * containerWidth + b.offsetX, y: (b.defaultY / 100) * containerHeight + b.offsetY };
                  if (((posB.x - posA.x) * smallestAxis.x + (posB.y - posA.y) * smallestAxis.y) < 0) {
                    smallestAxis.x = -smallestAxis.x; smallestAxis.y = -smallestAxis.y;
                  }

                  return { overlap: minOverlap, axis: smallestAxis };
                };

                const collision = solveDetailedCollision(newItems[i], newItems[j]);
              
              if (collision) {
                const { overlap, axis } = collision;
                const force = Math.min(overlap, 25);
                
                // Repel both items away from each other along the penetration axis
                newItems[i].offsetX -= axis.x * force * 0.6;
                newItems[i].offsetY -= axis.y * force * 0.6;
                newItems[j].offsetX += axis.x * force * 0.6;
                newItems[j].offsetY += axis.y * force * 0.6;

                // Add simple inertia (impulse transfer)
                // We'll give it a tiny bit of velocity based on the repulsion
                if (!a.isDragging && !b.isDragging) {
                  // If both are static but colliding, give them a kick
                  newItems[i].vx = (newItems[i].vx || 0) - axis.x * force * 0.2;
                  newItems[i].vy = (newItems[i].vy || 0) - axis.y * force * 0.2;
                  newItems[j].vx = (newItems[j].vx || 0) + axis.x * force * 0.2;
                  newItems[j].vy = (newItems[j].vy || 0) + axis.y * force * 0.2;
                }

                changed = true;
              }
            }
          }

          // Dynamic velocity and friction pass
          newItems.forEach(item => {
            if (!item.isDragging) {
              const vx = item.vx || 0;
              const vy = item.vy || 0;
              
              if (Math.abs(vx) > 0.01 || Math.abs(vy) > 0.01) {
                item.offsetX += vx;
                item.offsetY += vy;
                
                // Significant friction to bring them to rest
                item.vx = vx * 0.92;
                item.vy = vy * 0.92;
                changed = true;
              }
            }
          });

          // Strict viewport clamping pass for every item
          newItems.forEach(item => {
            const dim = getDim(item);
            const w = dim.w; const h = dim.h;
            const baseLeft = (item.defaultX / 100) * containerWidth;
            const baseTop = (item.defaultY / 100) * containerHeight;
            
            let minX, maxX, minY, maxY;

            if (item.bounds) {
              const b = item.bounds;
              minX = -baseLeft + w * (0.5 - b.minX);
              maxX = containerWidth - baseLeft + w * (0.5 - b.maxX);
              minY = -baseTop + h * (0.5 - b.minY);
              maxY = containerHeight - baseTop + h * (0.5 - b.maxY);
            } else {
              minX = -baseLeft + w * 0.5;
              maxX = containerWidth - baseLeft - w * 0.5;
              minY = -baseTop + h * 0.5;
              maxY = containerHeight - baseTop - h * 0.5;
            }

            const oldX = item.offsetX;
            const oldY = item.offsetY;
            item.offsetX = Math.max(minX, Math.min(maxX, item.offsetX));
            item.offsetY = Math.max(minY, Math.min(maxY, item.offsetY));
            if (oldX !== item.offsetX || oldY !== item.offsetY) changed = true;
          });
        }
        
        return changed ? newItems : prevItems;
      });
    };

    const interval = setInterval(solveCollisions, 32); 
    return () => clearInterval(interval);
  }, [currentSubpage]);

  // Elegant system synthesizer acoustic pop haptic
  const playClickFeedback = () => {
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // Pitch A4
        gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
      } catch (e) {
        // Fallback silently if audio context is blocked
      }
    }
  };

  const handleItemSingleClick = (itemId: string) => {
    playClickFeedback();
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        // Increased random rotation range as requested (+/- 60)
        const delta = Math.floor(Math.random() * 121) - 60; 
        let newRot = item.rotation + delta;
        
        // Ensure rotation stays relatively sane but allow it to cross 0/360
        return {
          ...item,
          rotation: newRot
        };
      }
      return item;
    }));
  };

  const handleItemDoubleClick = (itemId: string) => {
    playClickFeedback();
    
    // Consolidate camera and book items
    if (itemId === 'lomography' || itemId === 'kodak400') {
      setCurrentSubpage('photography');
    } else if (itemId === 'polaroidgo' || itemId === 'sx70') {
      setCurrentSubpage('sx70');
    } else if (itemId === 'polaroid180') {
      setCurrentSubpage('polaroid180');
    } else {
      setCurrentSubpage(itemId as any);
    }
  };

  const handleOffsetChange = (itemId: string, newOffset: { x: number; y: number }) => {
    setItems(prev => {
      const newItems = prev.map(item => 
        item.id === itemId ? { ...item, offsetX: newOffset.x, offsetY: newOffset.y } : item
      );
      
      const containerWidth = window.innerWidth;
      const containerHeight = window.innerHeight;
      
      // Resolve collisions using the updated state with OBB logic
      const keys = Object.keys(newItems);

      const getDim = (item: DeskItemType) => {
        const w = parseFloat(item.width);
        if (item.dynamicAspectRatio !== undefined) {
          return { w, h: w * item.dynamicAspectRatio };
        }
        if (item.aspectRatio?.includes('/')) {
          const parts = item.aspectRatio.match(/\[(\d+)\/(\d+)\]/);
          if (parts) return { w, h: w * (parseInt(parts[2]) / parseInt(parts[1])) };
        }
        return { w, h: w };
      };

      const solveDetailedCollision = (a: DeskItemType, b: DeskItemType) => {
        const dimA = getDim(a);
        const dimB = getDim(b);
        const wA = dimA.w; const hA = dimA.h;
        const wB = dimB.w; const hB = dimB.h;

        const getCorners = (item: DeskItemType, width: number, height: number, containerWidth: number, containerHeight: number) => {
          const rad = (item.rotation * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const cx = (item.defaultX / 100) * containerWidth + item.offsetX;
          const cy = (item.defaultY / 100) * containerHeight + item.offsetY;
          const b = item.bounds || { minX: 0, maxX: 1, minY: 0, maxY: 1 };
          const corners = [
            { x: width * (b.minX - 0.5), y: height * (b.minY - 0.5) },
            { x: width * (b.maxX - 0.5), y: height * (b.minY - 0.5) },
            { x: width * (b.maxX - 0.5), y: height * (b.maxY - 0.5) },
            { x: width * (b.minX - 0.5), y: height * (b.maxY - 0.5) },
          ];
          return corners.map(p => ({
            x: cx + p.x * cos - p.y * sin,
            y: cy + p.x * sin + p.y * cos
          }));
        };

        const cornersA = getCorners(a, wA, hA, containerWidth, containerHeight);
        const cornersB = getCorners(b, wB, hB, containerWidth, containerHeight);

        const getAxes = (corners: {x: number, y: number}[]) => {
          const axes = [];
          for (let i = 0; i < corners.length; i++) {
            const p1 = corners[i];
            const p2 = corners[(i + 1) % corners.length];
            axes.push({ x: -(p2.y - p1.y), y: p2.x - p1.x });
          }
          return axes;
        };

        const project = (corners: {x: number, y: number}[], axis: {x: number, y: number}) => {
          let min = Infinity; let max = -Infinity;
          for (const p of corners) {
            const dot = p.x * axis.x + p.y * axis.y;
            if (dot < min) min = dot;
            if (dot > max) max = dot;
          }
          return { min, max };
        };

        const axes = [...getAxes(cornersA), ...getAxes(cornersB)];
        let minOverlap = Infinity;
        let smallestAxis = { x: 0, y: 0 };

        for (let axis of axes) {
          const length = Math.sqrt(axis.x * axis.x + axis.y * axis.y);
          axis.x /= length; axis.y /= length;
          const projA = project(cornersA, axis);
          const projB = project(cornersB, axis);
          const overlap = Math.min(projA.max, projB.max) - Math.max(projA.min, projB.min);
          if (overlap <= 0) return null;
          if (overlap < minOverlap) {
            minOverlap = overlap;
            smallestAxis = axis;
          }
        }

        // Narrow Phase: Pixel-Perfect Point Testing
        if (a.edgePoints && a.hitMask && b.edgePoints && b.hitMask) {
          const checkPointAgainstItem = (pWorld: {x: number, y: number}, item: DeskItemType, w: number, h: number) => {
            const rad = (item.rotation * Math.PI) / 180;
            const cos = Math.cos(-rad);
            const sin = Math.sin(-rad);
            const cx = (item.defaultX / 100) * containerWidth + item.offsetX;
            const cy = (item.defaultY / 100) * containerHeight + item.offsetY;
            const lx = (pWorld.x - cx) * cos - (pWorld.y - cy) * sin;
            const ly = (pWorld.x - cx) * sin + (pWorld.y - cy) * cos;
            const u = lx / w + 0.5;
            const v = ly / h + 0.5;
            if (u >= 0 && u < 1 && v >= 0 && v < 1 && item.hitMask) {
              const mask = item.hitMask;
              const px = Math.floor(u * (mask[0].length));
              const py = Math.floor(v * (mask.length));
              return mask[py]?.[px] || false;
            }
            return false;
          };

          let collisionPoints = 0;
          for (let pLocal of a.edgePoints) {
            const rad = (a.rotation * Math.PI) / 180;
            const cos = Math.cos(rad); const sin = Math.sin(rad);
            const cx = (a.defaultX / 100) * containerWidth + a.offsetX;
            const cy = (a.defaultY / 100) * containerHeight + a.offsetY;
            const pWorld = { x: cx + (pLocal.x * wA * cos - pLocal.y * hA * sin), y: cy + (pLocal.x * wA * sin + pLocal.y * hA * cos) };
            if (checkPointAgainstItem(pWorld, b, wB, hB)) { collisionPoints++; break; }
          }
          if (collisionPoints === 0) {
            for (let pLocal of b.edgePoints) {
              const rad = (b.rotation * Math.PI) / 180;
              const cos = Math.cos(rad); const sin = Math.sin(rad);
              const cx = (b.defaultX / 100) * containerWidth + b.offsetX;
              const cy = (b.defaultY / 100) * containerHeight + b.offsetY;
              const pWorld = { x: cx + (pLocal.x * wB * cos - pLocal.y * hB * sin), y: cy + (pLocal.x * wB * sin + pLocal.y * hB * cos) };
              if (checkPointAgainstItem(pWorld, a, wA, hA)) { collisionPoints++; break; }
            }
            if (collisionPoints === 0) return null;
          }
        }

        const posA = { x: (a.defaultX / 100) * containerWidth + a.offsetX, y: (a.defaultY / 100) * containerHeight + a.offsetY };
        const posB = { x: (b.defaultX / 100) * containerWidth + b.offsetX, y: (b.defaultY / 100) * containerHeight + b.offsetY };
        const dot = (posB.x - posA.x) * smallestAxis.x + (posB.y - posA.y) * smallestAxis.y;
        if (dot < 0) { smallestAxis.x = -smallestAxis.x; smallestAxis.y = -smallestAxis.y; }

        return { overlap: minOverlap, axis: smallestAxis };
      };

      const physicsSteps = 10; // Increase steps for faster convergence
      for (let step = 0; step < physicsSteps; step++) {
        for (let i = 0; i < newItems.length; i++) {
          for (let j = i + 1; j < newItems.length; j++) {
            const idA = newItems[i].id; 
            const idB = newItems[j].id;
            
            const collision = solveDetailedCollision(newItems[i], newItems[j]);
            if (collision) {
              const { overlap, axis } = collision;
              
              // Softer damping per step for fluid separation
              const damping = 0.38;
              let weightA = 0.5; 
              let weightB = 0.5;
              
              if (idA === itemId) { weightA = 0; weightB = 1.0; }
              else if (idB === itemId) { weightA = 1.0; weightB = 0; }
              
              // Proportional separation for organic feel
              const separationStrength = overlap * damping; 
              
              newItems[i].offsetX -= axis.x * separationStrength * weightA;
              newItems[i].offsetY -= axis.y * separationStrength * weightA;
              newItems[j].offsetX += axis.x * separationStrength * weightB;
              newItems[j].offsetY += axis.y * separationStrength * weightB;
            }
          }
        }

        // Intra-step viewport clamping
        newItems.forEach(item => {
          const dim = getDim(item);
          const w = dim.w; const h = dim.h;
          const baseLeft = (item.defaultX / 100) * containerWidth;
          const baseTop = (item.defaultY / 100) * containerHeight;
          let minX, maxX, minY, maxY;
          if (item.bounds) {
            minX = -baseLeft + w * (0.5 - item.bounds.minX);
            maxX = containerWidth - baseLeft + w * (0.5 - item.bounds.maxX);
            minY = -baseTop + h * (0.5 - item.bounds.minY);
            maxY = containerHeight - baseTop + h * (0.5 - item.bounds.maxY);
          } else {
            minX = -baseLeft + w * 0.5; maxX = containerWidth - baseLeft - w * 0.5;
            minY = -baseTop + h * 0.5; maxY = containerHeight - baseTop - h * 0.5;
          }
          item.offsetX = Math.max(minX, Math.min(maxX, item.offsetX));
          item.offsetY = Math.max(minY, Math.min(maxY, item.offsetY));
        });
      }

      return newItems;
    });
  };

  const handlePhysicsDataLoad = (itemId: string, data: { 
    bounds: { minX: number, maxX: number, minY: number, maxY: number },
    hitMask: boolean[][],
    edgePoints: { x: number, y: number }[],
    aspectRatio: number
  }) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, ...data, dynamicAspectRatio: data.aspectRatio } : item
    ));
  };

  return (
    <div 
      ref={constraintsRef}
      id="main-desk-canvas"
      className="relative w-screen h-[100dvh] min-h-[100dvh] overflow-hidden touch-none overscroll-none font-sans selection:bg-stone-200 selection:text-[#2A2A2A]"
      style={{
        backgroundColor: '#EBE9E4', // Warm wooden/paper canvas tone
      }}
    >
      {/* Organic paper fiber / grain noise */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-multiply z-[1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Ambient vignetting shadows */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-500/5 to-stone-500/10 pointer-events-none z-[1]"></div>

      {/* Desktop instructional tag heading - Removed */}

      {/* Typewriter footers */}
      <footer className="absolute bottom-6 left-0 w-full z-0 text-center font-mono text-[9.5px] text-stone-600/60 tracking-[0.22em] uppercase select-none pointer-events-none">
        © 2026 CAPYPOLA
      </footer>

      {/* Main Table Stage - Scattered elements workspace */}
      <main className="absolute inset-0 w-full h-full overflow-visible z-10">
        <div className="w-full h-full relative p-0 overflow-visible">
          <AnimatePresence>
            {items.map((item) => (
              <DeskItemComponent 
                key={item.id} 
                item={item} 
                offset={{ x: item.offsetX, y: item.offsetY }}
                onOffsetChange={(off) => handleOffsetChange(item.id, off)}
                onPhysicsDataLoad={(data) => handlePhysicsDataLoad(item.id, data)}
                onSingleClick={() => handleItemSingleClick(item.id)}
                onDoubleClick={() => handleItemDoubleClick(item.id)}
                constraintsRef={constraintsRef}
              />
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Interactive Sub-Pages Fullscreen Overlay Deck */}
      <AnimatePresence mode="wait">
        {currentSubpage === 'photography' && (
          <LomographyPage 
            key="photo"
            onClose={() => setCurrentSubpage('none')} 
            playFeedback={playClickFeedback} 
          />
        )}
        {currentSubpage === 'sx70' && (
          <Sx70Page 
            key="sx"
            onClose={() => setCurrentSubpage('none')} 
            playFeedback={playClickFeedback} 
          />
        )}
        {currentSubpage === 'vinyl' && (
          <VinylPage 
            key="vnl"
            onClose={() => setCurrentSubpage('none')} 
            playFeedback={playClickFeedback} 
          />
        )}
        {currentSubpage === 'computer' && (
          <ComputerPage 
            key="comp"
            onClose={() => setCurrentSubpage('none')} 
            playFeedback={playClickFeedback} 
          />
        )}
        {currentSubpage === 'polaroid180' && (
          <Polaroid180Page 
            key="p180"
            onClose={() => setCurrentSubpage('none')} 
            playFeedback={playClickFeedback} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
