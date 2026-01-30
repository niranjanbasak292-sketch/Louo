
import React from 'react';
import { TournamentTier } from '../types';

interface TournamentHubProps {
  coins: number;
  onJoin: (t: TournamentTier) => void;
  onClose: () => void;
}

const TournamentHub: React.FC<TournamentHubProps> = ({ coins, onJoin, onClose }) => {
  const tiers: TournamentTier[] = [
    { id: '1', name: 'NOVICE', entryFee: 500, prize: 1800, players: 4, color: 'bg-green-600' },
    { id: '2', name: 'CHAMPION', entryFee: 2000, prize: 7500, players: 4, color: 'bg-indigo-600' },
    { id: '3', name: 'GRANDMASTER', entryFee: 10000, prize: 40000, players: 4, color: 'bg-yellow-600' },
  ];

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950 flex flex-col p-8 animate-slide-up">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black italic text-white uppercase">Arena Cups</h2>
          <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">Friendly Skill-Based Competition</p>
        </div>
        <button onClick={onClose} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-xl text-white">✕</button>
      </div>

      <div className="mb-6 p-5 bg-indigo-500/5 border border-indigo-500/10 rounded-[2rem]">
        <p className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest text-center leading-relaxed">
          Compete for virtual coins to unlock premium avatars and dice skins. Entry fees use in-game virtual currency only. No real money withdrawal.
        </p>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2">
        {tiers.map(t => (
          <div key={t.id} className={`${t.color} rounded-[2.5rem] p-7 flex justify-between items-center shadow-xl relative overflow-hidden group border border-white/10`}>
             <div className="text-white relative z-10">
                <h3 className="text-xl font-black mb-1 italic uppercase">{t.name} CUP</h3>
                <p className="text-[9px] font-bold uppercase tracking-widest opacity-70">Entry: {t.entryFee.toLocaleString()} Coins</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-base font-black">POOL: {t.prize.toLocaleString()}</span>
                  <span className="text-sm">🪙</span>
                </div>
             </div>
             <button 
               onClick={() => onJoin(t)} 
               disabled={coins < t.entryFee} 
               className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-black shadow-lg disabled:opacity-30 relative z-10 text-[10px] uppercase active:scale-95 transition-transform"
             >
               ENTER
             </button>
             <div className="absolute right-[-20px] top-[-20px] text-[100px] opacity-10 rotate-12 group-hover:scale-110 transition-transform select-none">🏆</div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center space-y-2">
        <p className="text-[8px] text-slate-500 font-black uppercase tracking-[0.2em]">
          NO REAL MONEY GAMBLING • ENTERTAINMENT PURPOSES ONLY
        </p>
        <p className="text-[7px] text-slate-700 font-bold uppercase tracking-widest">
          All prizes are purely virtual in-game rewards.
        </p>
      </div>
    </div>
  );
};

export default TournamentHub;
