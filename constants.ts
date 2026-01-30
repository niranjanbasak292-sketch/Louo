import { Color } from './types';

export const COLORS: Color[] = ['red', 'green', 'yellow', 'blue'];

export const COLOR_CONFIG = {
  red: { bg: 'bg-red-500', text: 'text-red-500', hex: '#ef4444', startCell: 0, homeEntry: 51, homeBase: { x: 0, y: 0 }, border: 'border-red-600' },
  green: { bg: 'bg-green-500', text: 'text-green-500', hex: '#22c55e', startCell: 13, homeEntry: 12, homeBase: { x: 9, y: 0 }, border: 'border-green-600' },
  yellow: { bg: 'bg-yellow-500', text: 'text-yellow-500', hex: '#eab308', startCell: 26, homeEntry: 25, homeBase: { x: 9, y: 9 }, border: 'border-yellow-600' },
  blue: { bg: 'bg-blue-500', text: 'text-blue-500', hex: '#3b82f6', startCell: 39, homeEntry: 38, homeBase: { x: 0, y: 9 }, border: 'border-blue-600' },
};

/**
 * Global track coordinates (52 cells)
 * Sequence follows standard Ludo clockwise movement on a 15x15 grid.
 */
export const TRACK_COORDS: [number, number][] = [
  // 0-4: Red arm top edge
  [1, 6], [2, 6], [3, 6], [4, 6], [5, 6],
  // 5-10: Green arm left edge
  [6, 5], [6, 4], [6, 3], [6, 2], [6, 1], [6, 0],
  // 11: Top center edge
  [7, 0],
  // 12-17: Green arm right edge (Index 13 is Green Start)
  [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5],
  // 18-23: Yellow arm top edge
  [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6],
  // 24: Right center edge
  [14, 7],
  // 25-30: Yellow arm bottom edge (Index 26 is Yellow Start)
  [14, 8], [13, 8], [12, 8], [11, 8], [10, 8], [9, 8],
  // 31-36: Blue arm right edge
  [8, 9], [8, 10], [8, 11], [8, 12], [8, 13], [8, 14],
  // 37: Bottom center edge
  [7, 14],
  // 38-43: Blue arm left edge (Index 39 is Blue Start)
  [6, 14], [6, 13], [6, 12], [6, 11], [6, 10], [6, 9],
  // 44-49: Red arm bottom edge
  [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  // 50: Left center edge
  [0, 7],
  // 51: Red arm left edge corner (Connects back to 0)
  [0, 6]
];

export const HOME_STRETCH: Record<Color, [number, number][]> = {
  red: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]],
  green: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]],
  yellow: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7], [8, 7]],
  blue: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8]],
};

/**
 * Global indices of safe squares on the TRACK_COORDS array.
 */
export const SAFE_CELLS = [0, 8, 13, 21, 26, 34, 39, 47];