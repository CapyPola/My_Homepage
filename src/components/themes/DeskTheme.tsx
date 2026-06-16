import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DeskItem as DeskItemType, AppTheme } from '../../types';
import DeskItemComponent from '../DeskItem';
import { BoxSelect, Shuffle, Sparkles } from 'lucide-react';
import Matter from 'matter-js';
import decomp from 'poly-decomp';

// Initialize poly-decomp for Matter.js
if (typeof window !== 'undefined') {
  (window as any).decomp = decomp;
}
// Set decomp globally for Matter to pick it up in fromVertices
Matter.Common.setDecomp(decomp);

// Import subpage modules
import LomographyPage from '../subpages/LomographyPage';
import Sx70Page from '../subpages/Sx70Page';
import VinylPage from '../subpages/VinylPage';
import ComputerPage from '../subpages/ComputerPage';
import Polaroid180Page from '../subpages/Polaroid180Page';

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
    width: "140px",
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
    width: "176px",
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
    width: "170px",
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

interface DeskThemeProps {
  onSubpageToggle?: (open: boolean) => void;
  key?: string;
}

export default function DeskTheme({ onSubpageToggle }: DeskThemeProps) {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [showDebug, setShowDebug] = useState(false);

  const [items, setItems] = useState<DeskItemType[]>(() => {
    return STATIC_DESK_ITEMS.map((item) => {
      // Generous random desktop bounds (14% to 86% X, 15% to 75% Y)
      const randX = 14 + Math.random() * 72;
      const randY = 15 + Math.random() * 60;
      const randRotate = (Math.random() - 0.5) * 50; // rotation angle in degrees
      return {
        ...item,
        defaultX: randX,
        defaultY: randY,
        rotation: randRotate,
        offsetX: 0,
        offsetY: 0
      };
    });
  });
  const itemsRef = useRef(items);
  useEffect(() => { itemsRef.current = items; }, [items]);

  const [currentSubpage, setCurrentSubpage] = useState<'none' | 'photography' | 'sx70' | 'vinyl' | 'computer' | 'polaroid180'>('none');

  // Matter.js Refs
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Record<string, Matter.Body>>({});
  const wallsRef = useRef<Matter.Body[]>([]);
  const dragConstraintRef = useRef<Matter.Constraint | null>(null);
  const dragOffsetRef = useRef<{ x: number; y: number } | null>(null);
  const requestRef = useRef<number | null>(null);

  // Helper to find item dimensions consistently
  const getItemDimensions = (item: DeskItemType) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const getPx = (s: string) => {
      if (s.endsWith('vw')) return (parseFloat(s) / 100) * window.innerWidth;
      return parseFloat(s);
    };
    const w = isMobile ? getPx(item.width) * 0.72 : getPx(item.width);
    const h = w * (item.dynamicAspectRatio || 1);
    return { w, h };
  };

  // Helper to clamp body within screen
  const clampBodyToScreen = (body: Matter.Body, item: DeskItemType) => {
    if (!body) return;
    const { w, h } = getItemDimensions(item);
    
    const worldW = window.innerWidth;
    const worldH = window.innerHeight;

    // Visual dimensions of the full card
    const halfW = w * 0.5;
    const halfH = h * 0.5;

    // Center of mass offsets
    const com = offsetsRef.current[item.id] || { x: 0, y: 0 };
    const rad = body.angle;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const rotatedComX = com.x * cos - com.y * sin;
    const rotatedComY = com.x * sin + com.y * cos;

    // The visual center is (body.position.x - rotatedComX)
    // We want the visual center to stay within [halfW, worldW - halfW]
    const minVisualX = halfW;
    const maxVisualX = worldW - halfW;
    const minVisualY = halfH;
    const maxVisualY = worldH - halfH;

    // Convert visual center limits to limits for the physical body position
    const minX = minVisualX + rotatedComX;
    const maxX = maxVisualX + rotatedComX;
    const minY = minVisualY + rotatedComY;
    const maxY = maxVisualY + rotatedComY;

    let px = body.position.x;
    let py = body.position.y;

    if (px < minX) { px = minX; Matter.Body.setVelocity(body, { x: 0, y: body.velocity.y }); }
    if (px > maxX) { px = maxX; Matter.Body.setVelocity(body, { x: 0, y: body.velocity.y }); }
    if (py < minY) { py = minY; Matter.Body.setVelocity(body, { x: body.velocity.x, y: 0 }); }
    if (py > maxY) { py = maxY; Matter.Body.setVelocity(body, { x: body.velocity.x, y: 0 }); }

    if (px !== body.position.x || py !== body.position.y) {
      Matter.Body.setPosition(body, { x: px, y: py });
    }
  };

  // Sync currentSubpage with parent
  useEffect(() => {
    onSubpageToggle?.(currentSubpage !== 'none');
  }, [currentSubpage, onSubpageToggle]);

  // Detection and sync of center-of-mass offsets
  const [offsets, setOffsets] = useState<Record<string, { x: number, y: number }>>({}); 
  const offsetsRef = useRef(offsets);
  useEffect(() => {
    offsetsRef.current = offsets;
  }, [offsets]);

  useEffect(() => {
    const isMobileInitial = window.innerWidth < 768;
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: isMobileInitial ? 2.0 : 0 }, 
      enableSleeping: false,
      positionIterations: 30,
      velocityIterations: 30,
      constraintIterations: 10
    });
    engineRef.current = engine;

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Initialize walls with high friction, no bounciness
    const thickness = 1000;
    const ground = Matter.Bodies.rectangle(w / 2, h + thickness / 2, w * 5, thickness, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
    const left = Matter.Bodies.rectangle(-thickness / 2, h / 2, thickness, h * 5, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
    const right = Matter.Bodies.rectangle(w + thickness / 2, h / 2, thickness, h * 5, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
    const ceiling = Matter.Bodies.rectangle(w / 2, -thickness / 2, w * 5, thickness, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
    wallsRef.current = [ground, left, right, ceiling];
    Matter.Composite.add(engine.world, wallsRef.current);

    // Initialize item bodies
    items.forEach(item => {
      const { w: itemWidth, h: itemHeight } = getItemDimensions(item);
      const body = Matter.Bodies.rectangle(
        (item.defaultX / 100) * w + item.offsetX,
        (item.defaultY / 100) * h + item.offsetY,
        itemWidth,
        itemHeight,
        { 
          friction: 0.8,
          frictionStatic: 1.0,
          restitution: 0.0, 
          frictionAir: 0.12,
          density: 1.5,
          slop: 0.01,
          angle: (item.rotation * Math.PI) / 180,
          label: item.id
        }
      );
      bodiesRef.current[item.id] = body;
      Matter.Composite.add(engine.world, body);
    });

    const handleResize = () => {
      if (!engineRef.current) return;
      const curW = window.innerWidth;
      const curH = window.innerHeight;
      
      engineRef.current.gravity.y = curW < 768 ? 2.0 : 0;
      engineRef.current.gravity.x = 0;

      // Update walls
      if (wallsRef.current.length) {
        Matter.Composite.remove(engineRef.current.world, wallsRef.current);
      }
      const wallThickness = 1000;
      const newGround = Matter.Bodies.rectangle(curW / 2, curH + wallThickness / 2, curW * 5, wallThickness, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
      const newLeft = Matter.Bodies.rectangle(-wallThickness / 2, curH / 2, wallThickness, curH * 5, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
      const newRight = Matter.Bodies.rectangle(curW + wallThickness / 2, curH / 2, wallThickness, curH * 5, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
      const newCeiling = Matter.Bodies.rectangle(curW / 2, -wallThickness / 2, curW * 5, wallThickness, { isStatic: true, friction: 0.8, frictionStatic: 1.0, restitution: 0.0, label: 'wall' });
      wallsRef.current = [newGround, newLeft, newRight, newCeiling];
      Matter.Composite.add(engineRef.current.world, wallsRef.current);
    };

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (!engineRef.current || window.innerWidth >= 768) return;
      const { gamma, beta } = event;
      if (gamma !== null && beta !== null) {
        // Convert screen tilts into natural realistic gravity vector offsets
        const tiltX = Math.max(-2.0, Math.min(2.0, gamma / 18));
        const tiltY = Math.max(0.5, Math.min(4.0, (beta - 30) / 15));
        engineRef.current.gravity.x = tiltX;
        engineRef.current.gravity.y = tiltY;
      }
    };

    window.addEventListener('resize', handleResize);
    if (window.innerWidth < 768) {
      window.addEventListener('deviceorientation', handleDeviceOrientation);
    }

    const animate = () => {
      if (currentSubpage === 'none' && engineRef.current) {
        // High-frequency constraint and position updates for dragging
        if (dragConstraintRef.current) {
          const item = itemsRef.current.find(i => i.isDragging);
          if (item) {
            const body = bodiesRef.current[item.id];
            const wVal = window.innerWidth;
            const hVal = window.innerHeight;
            const activeOffset = dragOffsetRef.current || { x: item.offsetX, y: item.offsetY };
            const targetX = (item.defaultX / 100) * wVal + activeOffset.x;
            const targetY = (item.defaultY / 100) * hVal + activeOffset.y;
            
            const com = offsetsRef.current[item.id] || { x: 0, y: 0 };
            const rad = body ? body.angle : 0;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const rotatedComX = com.x * cos - com.y * sin;
            const rotatedComY = com.x * sin + com.y * cos;

            const targetBodyX = targetX + rotatedComX;
            const targetBodyY = targetY + rotatedComY;

            dragConstraintRef.current.pointB = { x: targetBodyX, y: targetBodyY };
            
            if (body) {
              // Apply gentle, heavily damped angle restoration to keep items stable and elegant
              // "拖拽物品旋转不要这么灵敏" - we reduce restore speed and heavily damp any wobbles
              const targetAngle = (item.rotation * Math.PI) / 180;
              let angleDiff = targetAngle - body.angle;
              angleDiff = Math.atan2(Math.sin(angleDiff), Math.cos(angleDiff));
              Matter.Body.setAngularVelocity(body, body.angularVelocity * 0.90 + angleDiff * 0.012);

              // We remove all manual `setVelocity` or `setPosition` on the body here.
              // Relying 100% on a stiff native Matter constraint provides instant tracking ("跟手")
              // and eliminates any artificial pre-collision force fields ("空气弹力 before collision"),
              // translating into highly physical, solid, crisp contacts when colliding with other files/items.
            }
          }
        }

        // Use slightly higher sub-stepping for better collision resolution during fast drags
        const subSteps = 3;
        for (let i = 0; i < subSteps; i++) {
          Matter.Engine.update(engineRef.current, (1000 / 60) / subSteps);
        }

        setItems(prevItems => {
          let hasDiff = false;
          const currentW = window.innerWidth;
          const currentH = window.innerHeight;

          const nextItems = prevItems.map(item => {
            const body = bodiesRef.current[item.id];
            if (!body) return item;

            // Strict clamping during simulation
            clampBodyToScreen(body, item);

            const com = offsetsRef.current[item.id] || { x: 0, y: 0 };
            const rad = body.angle;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const rotatedComX = com.x * cos - com.y * sin;
            const rotatedComY = com.x * sin + com.y * cos;

            const nextX = body.position.x - rotatedComX - (item.defaultX / 100) * currentW;
            const nextY = body.position.y - rotatedComY - (item.defaultY / 100) * currentH;
            const nextRot = (body.angle * 180) / Math.PI;

            if (Math.abs(nextX - item.offsetX) > 0.05 || Math.abs(nextY - item.offsetY) > 0.05 || Math.abs(nextRot - item.rotation) > 0.05) {
              hasDiff = true;
              return { ...item, offsetX: nextX, offsetY: nextY, rotation: nextRot };
            }
            return item;
          });
          return hasDiff ? nextItems : prevItems;
        });
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      Matter.Engine.clear(engine);
    };
  }, [currentSubpage]); // Re-init on subpage change to reset physics state

  const handlePhysicsDataLoad = (itemId: string, data: any) => {
    if (!engineRef.current) return;

    const item = itemsRef.current.find(i => i.id === itemId);
    if (!item) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const itemWidth = getItemDimensions(item).w;
    const itemHeight = itemWidth * data.aspectRatio;

    // Remove existing body if any
    const existingBody = bodiesRef.current[itemId];
    if (existingBody) {
      Matter.Composite.remove(engineRef.current.world, existingBody);
    }

    // Opaque boundary calculation to completely eliminate "空气墙" (invisible margins)
    const bounds = data.bounds || { minX: 0, maxX: 1, minY: 0, maxY: 1 };
    const fW = bounds.maxX - bounds.minX;
    const fH = bounds.maxY - bounds.minY;

    const bodyW = Math.max(20, itemWidth * fW);
    const bodyH = Math.max(20, itemHeight * fH);

    // Center of opaque area relative to full image center
    const com = {
      x: itemWidth * ((bounds.minX + bounds.maxX) / 2 - 0.5),
      y: itemHeight * ((bounds.minY + bounds.maxY) / 2 - 0.5)
    };

    // Force perfect physical solid-contact properties
    const bodyOptions = {
      friction: 0.8,
      frictionStatic: 1.0, 
      restitution: 0.0, // Heavy, rigid, completely non-bouncy upon contact
      frictionAir: 0.12, // Proper tabletop drag
      density: 1.5,
      slop: 0.01,
      angle: (item.rotation * Math.PI) / 180,
      label: item.id
    };

    const targetX = (item.defaultX / 100) * w + item.offsetX;
    const targetY = (item.defaultY / 100) * h + item.offsetY;

    // Position of the opaque physics body relative to the visual container
    const rad = (item.rotation * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const rotatedComX = com.x * cos - com.y * sin;
    const rotatedComY = com.x * sin + com.y * cos;

    const body = Matter.Bodies.rectangle(
      targetX + rotatedComX,
      targetY + rotatedComY,
      bodyW,
      bodyH,
      bodyOptions
    );

    if (body) {
      bodiesRef.current[itemId] = body;
      Matter.Composite.add(engineRef.current.world, body);
      setOffsets(prev => ({ ...prev, [item.id]: com }));
    }
    
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, ...data, dynamicAspectRatio: data.aspectRatio } : i));
  };

  const handleDragStateChange = (itemId: string, isDragging: boolean) => {
    const body = bodiesRef.current[itemId];
    if (body && engineRef.current) {
      if (isDragging) {
        dragOffsetRef.current = null;
        // Create constraint for strong, physical dragging
        const wVal = window.innerWidth;
        const hVal = window.innerHeight;
        const item = itemsRef.current.find(i => i.id === itemId);
        if (item) {
          const targetX = (item.defaultX / 100) * wVal + item.offsetX;
          const targetY = (item.defaultY / 100) * hVal + item.offsetY;
          
          if (dragConstraintRef.current) {
            Matter.Composite.remove(engineRef.current.world, dragConstraintRef.current);
          }
          
          const com = offsetsRef.current[item.id] || { x: 0, y: 0 };
          const rad = body.angle;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const rotatedComX = com.x * cos - com.y * sin;
          const rotatedComY = com.x * sin + com.y * cos;

          const targetBodyX = targetX + rotatedComX;
          const targetBodyY = targetY + rotatedComY;

          dragConstraintRef.current = Matter.Constraint.create({
            bodyA: body,
            pointB: { x: targetBodyX, y: targetBodyY },
            stiffness: 0.85, 
            damping: 0.05,
            length: 0
          });
          
          Matter.Composite.add(engineRef.current.world, dragConstraintRef.current);
          body.frictionAir = 0.15;
        }
      } else {
        // Remove constraint on release
        if (dragConstraintRef.current) {
          Matter.Composite.remove(engineRef.current.world, dragConstraintRef.current);
          dragConstraintRef.current = null;
        }
        dragOffsetRef.current = null;
        body.frictionAir = 0.12;
      }
    }
    setItems(prev => prev.map(item => item.id === itemId ? { ...item, isDragging } : item));
  };

  const handleRelease = (itemId: string, velocity: { x: number; y: number }) => {
    const body = bodiesRef.current[itemId];
    if (body) {
      body.frictionAir = 0.12; 
      // Moderate release velocity for natural tabletop inertia
      const velFactor = 0.035; 
      const maxVel = 18; 
      const vx = Math.max(-maxVel, Math.min(maxVel, velocity.x * velFactor));
      const vy = Math.max(-maxVel, Math.min(maxVel, velocity.y * velFactor));
      Matter.Body.setVelocity(body, { x: vx, y: vy });

      // Apply tactile angular spin on lateral flick for authentic weight simulation!
      const spinFactor = 0.001;
      const angularVel = Math.max(-0.25, Math.min(0.25, (velocity.x - velocity.y) * spinFactor));
      Matter.Body.setAngularVelocity(body, body.angularVelocity * 0.4 + angularVel);
    }
  };

  const handleOffsetChange = (itemId: string, newOffset: { x: number; y: number }) => {
    dragOffsetRef.current = newOffset;
  };

  const playClickFeedback = () => {
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode); gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine'; oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        oscillator.start(); oscillator.stop(audioCtx.currentTime + 0.1);
      } catch (e) {}
    }
  };

  const handleItemSingleClick = (itemId: string) => {
    playClickFeedback();
    const body = bodiesRef.current[itemId];
    if (body) {
      const force = (Math.random() - 0.5) * 0.2;
      Matter.Body.applyForce(body, body.position, { x: force, y: -0.1 });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.2);
    }
  };

  const handleItemDoubleClick = (itemId: string) => {
    playClickFeedback();
    if (itemId === 'lomography' || itemId === 'kodak400') setCurrentSubpage('photography');
    else if (itemId === 'polaroidgo' || itemId === 'sx70') setCurrentSubpage('sx70');
    else if (itemId === 'polaroid180') setCurrentSubpage('polaroid180');
    else setCurrentSubpage(itemId as any);
  };

  const handleScramble = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    
    setItems(prevItems => {
      const next = prevItems.map(item => {
        const randX = 14 + Math.random() * 72;
        const randY = 15 + Math.random() * 60;
        const randRotate = (Math.random() - 0.5) * 50; 
        
        // Update the physics body position directly
        const body = bodiesRef.current[item.id];
        if (body) {
          const com = offsetsRef.current[item.id] || { x: 0, y: 0 };
          const rad = (randRotate * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const rotatedComX = com.x * cos - com.y * sin;
          const rotatedComY = com.x * sin + com.y * cos;

          // Target X and Y on the screen
          const targetX = (randX / 100) * w;
          const targetY = (randY / 100) * h;
          
          Matter.Body.setPosition(body, { x: targetX + rotatedComX, y: targetY + rotatedComY });
          Matter.Body.setAngle(body, rad);
          Matter.Body.setVelocity(body, { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 4 });
          Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
        }
        
        return {
          ...item,
          defaultX: randX,
          defaultY: randY,
          rotation: randRotate,
          offsetX: 0,
          offsetY: 0
        };
      });
      return next;
    });

    playClickFeedback();
  };

  return (
    <div 
      ref={constraintsRef}
      className="relative w-screen h-[100dvh] min-h-[100dvh] overflow-hidden touch-none overscroll-none font-sans selection:bg-stone-200 selection:text-[#2A2A2A]"
      style={{ backgroundColor: '#EBE9E4' }}
    >
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-multiply z-[1]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-500/5 to-stone-500/10 pointer-events-none z-[1]"></div>
      
      <footer 
        onDoubleClick={() => {
          setShowDebug(prev => !prev);
          playClickFeedback();
        }}
        className="absolute bottom-6 left-0 w-full z-50 text-center font-mono text-[9.5px] text-stone-600/60 hover:text-stone-850 tracking-[0.22em] uppercase select-none pointer-events-auto cursor-pointer transition-colors"
        title="Double click to toggle physics boundaries / 双击切换物理边界"
      >
        © 2026 CAPYPOLA
      </footer>
      <main className="absolute inset-0 w-full h-full overflow-visible z-10">
        <div className="w-full h-full relative p-0 overflow-visible">
          <AnimatePresence>
            {items.map((item) => {
              const isItemDragging = item.isDragging;
              const { w: itemW, h: itemH } = getItemDimensions(item);

              return (
                <div key={item.id} className="absolute inset-0 pointer-events-none overflow-visible">
                  {showDebug && item.edgePoints && (
                    <div
                      className="absolute pointer-events-none z-[100]"
                      style={{
                        left: `${item.defaultX}%`,
                        top: `${item.defaultY}%`,
                        transform: `translate3d(${item.offsetX}px, ${item.offsetY}px, 0px) rotate(${item.rotation}deg)`,
                        width: itemW,
                        height: itemH,
                        marginLeft: -itemW / 2,
                        marginTop: -itemH / 2,
                        willChange: 'transform',
                      }}
                    >
                      <svg 
                        className="absolute inset-0 overflow-visible"
                        style={{ 
                          width: '100%',
                          height: '100%'
                        }}
                      >
                        <path
                          d={`M ${(item.edgePoints[0].x + 0.5) * itemW} ${(item.edgePoints[0].y + 0.5) * itemH} ${item.edgePoints.map(p => `L ${(p.x + 0.5) * itemW} ${(p.y + 0.5) * itemH}`).join(' ')} Z`}
                          fill="rgba(249, 115, 22, 0.4)"
                          stroke="rgb(249, 115, 22)"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <circle cx="50%" cy="50%" r="4" fill="red" />
                      </svg>
                    </div>
                  )}
                  
                  <div
                    className="absolute cursor-grab active:cursor-grabbing origin-center select-none pointer-events-auto"
                    style={{
                      left: `${item.defaultX}%`,
                      top: `${item.defaultY}%`,
                      transform: `translate3d(${item.offsetX}px, ${item.offsetY}px, 0px) rotate(${item.rotation}deg)`,
                      width: itemW,
                      height: itemH,
                      zIndex: isItemDragging ? 50 : (item.zIndex || 10),
                      marginLeft: -itemW / 2,
                      marginTop: -itemH / 2,
                      willChange: 'transform',
                    }}
                  >
                    <motion.div
                      className="w-full h-full"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{
                        opacity: 1,
                        scale: isItemDragging ? 1.05 : 1,
                      }}
                      transition={{
                        scale: { duration: 0.15, ease: 'easeOut' },
                        opacity: { duration: 0.2 }
                      }}
                      style={{
                        WebkitBackfaceVisibility: 'hidden',
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <DeskItemComponent 
                        item={item} 
                        offset={{ x: item.offsetX, y: item.offsetY }}
                        onOffsetChange={(off) => handleOffsetChange(item.id, off)}
                        onDragStateChange={(dragging) => handleDragStateChange(item.id, dragging)}
                        onRelease={(vel) => handleRelease(item.id, vel)}
                        onPhysicsDataLoad={(data) => handlePhysicsDataLoad(item.id, data)}
                        onSingleClick={() => handleItemSingleClick(item.id)}
                        onDoubleClick={() => handleItemDoubleClick(item.id)}
                        constraintsRef={constraintsRef}
                      />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </main>
      <AnimatePresence>
        {currentSubpage === 'photography' && <LomographyPage key="photo" onClose={() => setCurrentSubpage('none')} playFeedback={playClickFeedback} />}
        {currentSubpage === 'sx70' && <Sx70Page key="sx" onClose={() => setCurrentSubpage('none')} playFeedback={playClickFeedback} />}
        {currentSubpage === 'vinyl' && <VinylPage key="vnl" onClose={() => setCurrentSubpage('none')} playFeedback={playClickFeedback} />}
        {currentSubpage === 'computer' && <ComputerPage key="comp" onClose={() => setCurrentSubpage('none')} playFeedback={playClickFeedback} />}
        {currentSubpage === 'polaroid180' && <Polaroid180Page key="p180" onClose={() => setCurrentSubpage('none')} playFeedback={playClickFeedback} />}
      </AnimatePresence>
    </div>
  );
}
