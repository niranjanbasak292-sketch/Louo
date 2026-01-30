import React from 'react';
import { Player, Pawn } from '../types';
import { SAFE_CELLS, TRACK_COORDS } from '../constants';
import { getAbsoluteGridPosition } from '../logic/gameEngine';

interface GameBoardProps {
  players: Player[];
  onPawnClick: (pawn: Pawn) => void;
  activeColor: string;
  canMove: boolean;
  premiumStars: boolean;
}

const GameBoard: React.FC<GameBoardProps> = ({ players, onPawnClick, activeColor, canMove, premiumStars }) => {
  const renderCell = (x: number, y: number) => {
    // সেফ সেল চেক
    const isSafe = SAFE_CELLS.some(idx => TRACK_COORDS[idx][0] === x && TRACK_COORDS[idx][1] === y);
    
    return (
      <div className="border-[0.5px] border-slate-100 h-full w-full bg-white flex items-center justify-center relative overflow-hidden">
        {isSafe && <span className={`star-icon ${premiumStars ? 'star-active' : ''}`}>★</span>}
        <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent pointer-events-none" />
      </div>
    );
  };

  const cells = [];
  for (let y = 0; y < 15; y++) {
    for (let x = 0; x < 15; x++) {
      cells.push(<div key={`${x}-${y}`} className="w-full h-full">{renderCell(x, y)}</div>);
    }
  }

  const allPawns = players.flatMap(p => p.pawns);

  return (
    <div className="relative w-full aspect-square bg-slate-900 rounded-[2.5rem] p-2 border-[8px] border-slate-800 shadow-2xl">
      <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden bg-white">
        <div className="grid grid-cols-15 grid-rows-15 w-full h-full absolute inset-0">{cells}</div>
        
        {/* ঘর (Homes) ডিজাইন এখানে রেন্ডার হবে */}
        
        {allPawns.map(pawn => {
          if (pawn.isHome) return null;
          const { x, y } = getAbsoluteGridPosition(pawn);
          const isClickable = pawn.color === activeColor && canMove;
          
          return (
            <div
              key={pawn.id}
              onClick={() => isClickable && onPawnClick(pawn)}
              className={`absolute w-[5.5%] h-[5.5%] rounded-full border-2 border-white shadow-xl transition-all duration-300 transform cursor-pointer z-[100] ${isClickable ? 'scale-125 animate-bounce' : ''}`}
              style={{ 
                left: `${(x / 15) * 100}%`, 
                top: `${(y / 15) * 100}%`, 
                transform: 'translate(-50%, -50%)',
                backgroundColor: pawn.color 
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default GameBoard;
