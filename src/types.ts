export type AppTheme = 'desk' | 'minimal' | 'retro';

export interface DeskItem {
  id: string;
  title: string;
  label: string;
  imageUrl: string;
  defaultX: number; // percentage based for responsive positioning
  defaultY: number; // percentage based
  rotation: number; // initial tilt angle
  width: string; // Tailwind width class or custom style
  aspectRatio: string; // e.g. "aspect-square" or custom
  accentColor: string;
  isCustomMask?: boolean;
  linkUrl?: string;
  number?: number;
  name?: string;
  offsetX: number;
  offsetY: number;
  vx?: number;
  vy?: number;
  isDragging?: boolean;
  bounds?: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
  hitMask?: boolean[][]; // 2D bitmask for pixel-perfect hit detection
  edgePoints?: { x: number; y: number }[]; // Sampled boundary points for collision checks
  dynamicAspectRatio?: number; // Loaded image's real H/W ratio
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
  year: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface GuestbookMessage {
  id: string;
  name: string;
  email: string;
  content: string;
  timestamp: string;
  stamp: string; // "heart", "star", "approved", "coffee"
}

export interface TechSkill {
  name: string;
  level: number; // percentage 0-100
  category: 'core' | 'design' | 'tools';
  description: string;
}
