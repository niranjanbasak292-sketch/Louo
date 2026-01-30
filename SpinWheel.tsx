
import React, { useState, useEffect, useRef } from 'react';
import { soundManager } from '../logic/soundManager';

interface SpinWheelProps {
  onWin: (amount: number) => void;
  onClose: () => void;
}

interface Sector {
  label: string;
  color: string;
}

const SpinWheel: React.FC<SpinWheelProps> = ({ onWin, onClose }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [hasSpun, setHasSpun] = useState(false);
  const [wonAmount, setWonAmount] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const sectors: Sector[] = [
    { label: "100", color: "#e74c3c" },
    { label: "200", color: "#3498db" },
    { label: "500", color: "#2ecc71" },
    { label: "100", color: "#f1c40f" },
    { label: "1000", color: "#9b59b6" },
    { label: "200", color: "#1abc9c" },
    { label: "500", color: "#e67e22" },
    { label: "0", color: "#34495e" },
    { label: "2000", color: "#ecf0f1" },
    { label: "100", color: "#d35400" }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalSectors = sectors.length;
    const arc = 2 * Math.PI / totalSectors;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2;

    const drawWheel = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sectors.forEach((sector, i) => {
        const sectorAngle = i * arc;
        
        ctx.beginPath();
        ctx.fillStyle = sector.color;
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, sectorAngle, sectorAngle + arc);
        ctx.lineTo(centerX, centerY);
        ctx.fill();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(sectorAngle + arc / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = (sector.color === "#ecf0f1") ? "#000" : "#fff";
        ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(sector.label, radius - 20, 10);
        ctx.restore();
      });

      ctx.beginPath();
      ctx.arc(centerX, centerY, 15, 0, Math.PI * 2);
      ctx.fillStyle = "#222";
      ctx.fill();
      ctx.strokeStyle = "#f1c40f";
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    drawWheel();
  }, []);

  const spin = () => {
    if (isSpinning || hasSpun) return;
    
    // Fixed: 'dice' is not a valid sound key; using 'roll' instead.
    soundManager.play('roll');
    
    setIsSpinning(true);
    const spins = 5 * 360;
    const extraRotation = Math.floor(Math.random() * 360);
    const newRotation = rotation + spins + extraRotation;
    setRotation(newRotation);

    const totalSectors = sectors.length;
    const arcDegree = 360 / totalSectors;
    const visualRotation = newRotation % 360;
    const stoppedAngle = (270 - visualRotation + 360) % 360;
    const winningIndex = Math.floor(stoppedAngle / arcDegree);
    const win = parseInt(sectors[winningIndex].label);

    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
      setWonAmount(win);
      setTimeout(() => onWin(win), 1500);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#050a12]/98 flex flex-col items-center justify-center p-6 animate-slide-up overflow-y-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">
          PREMIUM <span className="text-[#f1c40f]">ARENA</span> SPIN
        </h2>
        <div className="h-1 w-24 bg-[#f1c40f] mx-auto mt-2 rounded-full shadow-[0_0_10px_#f1c40f]" />
      </div>

      <div className="relative flex flex-col items-center">
        <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-red-600 z-[100] filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]"></div>
        <div className="relative p-4 bg-gradient-to-br from-[#f1c40f] to-[#d4ac0d] rounded-full shadow-[0_0_40px_rgba(241,196,15,0.4)] border-4 border-slate-900">
          <canvas 
            ref={canvasRef} 
            width={340} 
            height={340}
            className="block rounded-full border-[5px] border-slate-900 transition-transform duration-[4000ms]"
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transitionTimingFunction: 'cubic-bezier(0.15, 0, 0.15, 1)' 
            }}
          />
          <button 
            onClick={spin}
            disabled={isSpinning || hasSpun}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full border-4 border-[#f1c40f] z-[110] shadow-[0_4px_15px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center transition-transform active:scale-90 disabled:grayscale disabled:opacity-50"
          >
            <span className="text-slate-950 font-black text-sm tracking-tighter">{isSpinning ? '...' : 'SPIN'}</span>
          </button>
        </div>
      </div>

      <div className="mt-8 h-20 flex flex-col items-center justify-center">
        {wonAmount !== null && (
          <div className="animate-bounce bg-gradient-to-r from-yellow-500 to-yellow-600 text-slate-950 px-10 py-4 rounded-full font-black text-2xl shadow-2xl border-4 border-white/20">
            {wonAmount === 0 ? 'Ouch!' : `+${wonAmount.toLocaleString()} 🎲`}
          </div>
        )}
      </div>

      <div className="mt-4 w-full max-w-sm space-y-4">
          <div className="bg-[#0f172a] border-l-4 border-[#fbbf24] p-4 rounded-lg shadow-2xl border border-white/5">
              <h4 className="text-[#fbbf24] font-black text-[12px] uppercase mb-1 tracking-tight">FAIR PLAY & VIRTUAL REWARDS</h4>
              <p className="text-[#cbd5e1] text-[10px] leading-relaxed font-medium">
                  All outcomes are determined by a secure <strong>Random Number Generator (RNG)</strong>. 
                  Virtual coins have <strong>no real-world monetary value</strong>.
              </p>
          </div>
          <button onClick={() => { soundManager.play('click'); onClose(); }} disabled={isSpinning} className="w-full text-indigo-400 font-black uppercase tracking-widest text-[10px] py-4 bg-white/5 rounded-2xl border border-white/5 active:bg-white/10">Back to Dashboard</button>
      </div>
    </div>
  );
};

export default SpinWheel;
