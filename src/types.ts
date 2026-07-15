export interface Balloon {
  id: string;
  x: number; // percentage width (0-100)
  y: number; // percentage height from bottom (0-100)
  color: string;
  size: number;
  speed: number;
  popped: boolean;
  wish: string;
}

export interface CatchableButterfly {
  id: string;
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  scale: number;
  vx: number;
  vy: number;
  color: string;
  quote: string;
  caught: boolean;
}

export interface InteractiveHeart {
  id: string;
  x: number;
  y: number;
  size: number;
  speed: number;
  content: string;
  type: 'compliment' | 'memory' | 'message';
  clicked: boolean;
}

export interface BirthdayWish {
  id: string;
  author: string;
  text: string;
}
