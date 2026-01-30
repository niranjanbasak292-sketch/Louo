import { Pawn, Color, Player } from '../types';
import { TRACK_COORDS, HOME_STRETCH, COLOR_CONFIG, SAFE_CELLS } from '../constants';

/**
 * Maps a pawn's internal position to 15x15 grid coordinates.
 */
export const getAbsoluteGridPosition = (pawn: Pawn): { x: number, y: number } => {
  const { color, position } = pawn;
  
  if (position === -1) {
    const base = COLOR_CONFIG[color].homeBase;
    const offset = parseInt(pawn.id.split('-')[1]);
    // Pocket positions in the 6x6 base area
    const grid = [[1.5, 1.5], [4.5, 1.5], [1.5, 4.5], [4.5, 4.5]];
    return { x: base.x + grid[offset][0], y: base.y + grid[offset][1] };
  }
  
  if (position >= 0 && position <= 51) {
    const globalIdx = (position + COLOR_CONFIG[color].startCell) % 52;
    const [x, y] = TRACK_COORDS[globalIdx];
    return { x: x + 0.5, y: y + 0.5 }; // Center in cell
  }
  
  if (position >= 52 && position <= 57) {
    const [x, y] = HOME_STRETCH[color][position - 52];
    return { x: x + 0.5, y: y + 0.5 }; // Center in cell
  }
  
  return { x: 7.5, y: 7.5 };
};

/**
 * Validates if a pawn can move exactly 'roll' steps.
 * Boundary Check: total distance cannot exceed 57 (Victory square).
 */
export const canMovePawn = (pawn: Pawn, roll: number): boolean => {
  if (pawn.isHome) return false;
  
  // Release from base only on 6
  if (pawn.position === -1) {
    return roll === 6;
  }
  
  // Boundary Check: Must not overshoot the home center (57)
  if (pawn.position + roll > 57) {
    return false;
  }
  
  return true;
};

/**
 * Checks for collision (killing) on shared track.
 */
export const getCollision = (movingPawn: Pawn, newPosition: number, players: Player[]): { playerIdx: number, pawnIdx: number } | null => {
  // Collisions only possible on the main 52-cell track.
  if (newPosition < 0 || newPosition > 51) return null;
  
  const globalPosIdx = (newPosition + COLOR_CONFIG[movingPawn.color].startCell) % 52;
  
  // Safe zones protect pawns.
  if (SAFE_CELLS.includes(globalPosIdx)) return null;

  for (let pi = 0; pi < players.length; pi++) {
    const player = players[pi];
    if (player.color === movingPawn.color) continue;
    
    for (let pni = 0; pni < player.pawns.length; pni++) {
      const p = player.pawns[pni];
      if (p.position >= 0 && p.position <= 51) {
        const otherGlobalIdx = (p.position + COLOR_CONFIG[p.color].startCell) % 52;
        if (otherGlobalIdx === globalPosIdx) return { playerIdx: pi, pawnIdx: pni };
      }
    }
  }
  return null;
};

/**
 * AI logic for bot players with priority-based decision making.
 */
export const getBotMove = (player: Player, roll: number, allPlayers: Player[]): Pawn | null => {
  const possibleMoves = player.pawns.filter(p => canMovePawn(p, roll));
  if (possibleMoves.length === 0) return null;
  
  // Priority 1: Finish the game (most impactful move)
  for (const p of possibleMoves) {
    if (p.position + roll === 57) return p;
  }
  
  // Priority 2: Kill Opponent (aggressive strategy)
  for (const p of possibleMoves) {
    const newPos = p.position === -1 ? 0 : p.position + roll;
    const collision = getCollision(p, newPos, allPlayers);
    if (collision) return p;
  }
  
  // Priority 3: Exit Base (get pieces onto track)
  const basePawn = possibleMoves.find(p => p.position === -1);
  if (basePawn && roll === 6) return basePawn;
  
  // Priority 4: Home Stretch (move closer to goal)
  const stretchPawn = possibleMoves.find(p => p.position >= 51);
  if (stretchPawn) return stretchPawn;

  // Default: Move the most advanced piece to maximize pressure
  return possibleMoves.sort((a, b) => b.position - a.position)[0];
};