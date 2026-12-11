export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type SubMode = 'belajar' | 'mencongak';

export type InputStyle = 'grid1to10' | 'numpad';

export type Level1Object = 'apple' | 'star' | 'marble';

export interface ScatterPosition {
  x: number; // percentage 10-90
  y: number; // percentage 15-85
  rot: number; // degrees
}

export type GasingQuestion =
  | {
      level: 1;
      key: string;
      count: number;
      objectType: Level1Object;
      positions: ScatterPosition[];
      answer: number;
      promptText: string;
    }
  | {
      level: 2;
      key: string;
      redCount: number;
      blueCount: number;
      answer: number;
      promptText: string;
    }
  | {
      level: 3;
      key: string;
      filled: number;
      answer: number;
      promptText: string;
    }
  | {
      level: 4;
      key: string;
      tens: 1;
      ones: number;
      answer: number;
      promptText: string;
    }
  | {
      level: 5;
      key: string;
      a: number;
      b: number;
      needForTen: number;
      remainder: number;
      answer: number;
      promptText: string;
    }
  | {
      level: 6;
      key: string;
      total: number;
      subtract: number;
      answer: number;
      promptText: string;
    }
  | {
      level: 7;
      key: string;
      minuend: number; // 11..18
      ones: number; // 1..8
      subtrahend: number; // ones+1..9
      leftFromTen: number; // 10 - subtrahend
      answer: number; // leftFromTen + ones
      promptText: string;
    }
  | {
      level: 8;
      key: string;
      a: number;
      b: number;
      tensA: number;
      onesA: number;
      tensB: number;
      onesB: number;
      tensSum: number;
      onesSum: number;
      answer: number;
      promptText: string;
    };

export interface LevelMeta {
  id: LevelId;
  title: string;
  shortTitle: string;
  concept: string;
  belajarTip: string;
  mencongakTip: string;
  inputStyle: InputStyle;
  badgeTitle: string;
  badgeSubtitle: string;
  accentHex: string;
  softBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
}

export interface LevelProgressStats {
  completed: boolean;
  bestStreak: number;
  attempts: number;
  correctTotal: number;
}

export interface StudentProgress {
  highestUnlockedLevel: LevelId;
  demoMode: boolean;
  soundEnabled: boolean;
  totalAnswered: number;
  totalCorrect: number;
  earnedBadges: LevelId[];
  levelStats: Record<LevelId, LevelProgressStats>;
}
