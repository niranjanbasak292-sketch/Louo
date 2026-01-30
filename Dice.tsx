import React from 'react';

interface DiceProps {
  value: number;
  isRolling: boolean;
  onClick: () => void;
  disabled: boolean;
  color: string;
}

const Dice: React.FC<DiceProps> = ({ value, isRolling, onClick, disabled, color }) => {
  const dots: Record<number, number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 3, 6, 2, 5, 8],
  };

  return (
    <div className="relative group perspective-1000">
      {/* Active Indicator Glow */}
      {!disabled && !isRolling && (
        <div className="absolute inset-[-15px] bg-white/20 blur-2xl rounded-full animate-pulse pointer-events-none" />
      )}
      
      <button
        onClick={onClick}
        disabled={disabled || isRolling}
        className={`w-20 h-20 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.5)] flex items-center justify-center p-4 transition-all duration-700 
          ${isRolling ? 'rotate-[1440deg] scale-90 translate-y-4' : 'rotate-0 hover:scale-105 active:scale-95'} 
          ${disabled ? 'grayscale opacity-30 cursor-not-allowed' : 'cursor-pointer'} 
          bg-white border-[3px] border-slate-200 relative overflow-hidden`}
      >
        {/* Face Gradient for 3D depth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 via-white to-white pointer-events-none" />
        
        {/* Subtle highlights */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/90" />
        <div className="absolute bottom-0 right-0 w-1 h-full bg-slate-300" />

        <div className={`grid grid-cols-3 grid-rows-3 w-full h-full gap-2 relative z-10 ${isRolling ? 'animate-pulse' : ''}`}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="flex items-center justify-center">
              {dots[value]?.includes(i) && (
                <div className="w-3.5 h-3.5 bg-slate-900 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]" />
              )}
            </div>
          ))}
        </div>
      </button>
      
      {/* Contact Shadow */}
      <div className={`mt-3 h-1.5 bg-black/40 blur-lg rounded-full mx-auto transition-all duration-700 ${isRolling ? 'w-10 opacity-20' : 'w-16 opacity-100'}`} />
    </div>
  );
};

export default Dice;