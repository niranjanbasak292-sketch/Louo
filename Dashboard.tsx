import React, { useState } from 'react';
import { soundManager } from '../logic/soundManager';
import { LEGAL_CONTENT } from '../logic/vault';

interface DashboardProps {
  onStart: (playerCount: number) => void;
  onOpenStore: () => void;
  onOpenSpin: () => void;
  onOpenTournament: () => void;
  onOpenPrivate: () => void;
  coins: number;
  onClaimDaily: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  onStart, 
  onOpenStore, 
  onOpenSpin, 
  onOpenTournament, 
  onOpenPrivate, 
  coins, 
  onClaimDaily 
}) => {
  const [showLegal, setShowLegal] = useState(false);
  const [showHowTo, setShowHowTo] = useState(false);

  const ArenaRules = [
    { title: "1. RELEASING PIECES", desc: "To move a piece from your base onto the main track, you must roll a 6." },
    { title: "2. CAPTURING OPPONENTS", desc: "Land on an opponent's piece to send it back home! This also grants you a Bonus Roll." },
    { title: "3. VICTORY GOAL", desc: "Navigate all 4 of your pieces to the central Home area. The first to finish wins the match!" }
  ];

  return (
    <div className="flex flex-col h-full w-full bg-[#f8fafc] text-slate-900 p-6 overflow-y-auto pb-32">
      <header className="flex justify-between items-center py-4">
        <div>
           <h1 className="text-2xl font-black italic tracking-tighter leading-none uppercase text-slate-900">Dice Arena</h1>
           <div className="flex items-center space-x-1.5 mt-1">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <p className="text-slate-400 text-[8px] font-black tracking-widest uppercase">4,210 Players Online</p>
           </div>
        </div>
        <div className="flex items-center space-x-3">
          {/* Three Dot Menu as requested for Legal */}
          <button 
            onClick={() => { soundManager.play('click'); setShowLegal(true); }} 
            className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center space-y-1 active:scale-90 transition-transform"
          >
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
          </button>
          
          <div className="bg-white px-4 py-2.5 rounded-2xl flex items-center space-x-2 border border-slate-200 shadow-sm">
            <span className="text-lg">🎲</span>
            <span className="font-black tabular-nums text-xs text-slate-900">{coins.toLocaleString()}</span>
            <button onClick={onOpenStore} className="ml-2 w-6 h-6 bg-[#ffe259] rounded-lg flex items-center justify-center text-slate-950 text-[12px] font-black shadow-sm active:scale-90 transition-transform">+</button>
          </div>
        </div>
      </header>

      <div className="space-y-6 mt-4">
        <div onClick={onOpenTournament} className="h-44 w-full bg-[linear-gradient(135deg,#6366f1,#a855f7)] rounded-[2.5rem] p-7 flex flex-col justify-end relative overflow-hidden shadow-xl cursor-pointer active:scale-95 transition-all group border border-white/20">
           <div className="relative z-10">
              <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-[8px] font-black mb-3 inline-block uppercase tracking-wider border border-white/10">PREMIUM EVENT</span>
              <h2 className="text-3xl font-black mb-0.5 tracking-tighter uppercase text-white leading-none">GRAND ARENA</h2>
              <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest">Compete for massive rewards</p>
           </div>
           <div className="absolute right-[-15px] top-[-15px] text-[160px] text-white/10 rotate-12 font-black pointer-events-none">WIN</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button onClick={() => onStart(2)} className="aspect-square bg-white rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-slate-950 shadow-sm active:scale-95 transition-all border border-slate-200 border-b-[6px] hover:border-indigo-100">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                <span className="text-4xl">🤖</span>
              </div>
              <h3 className="font-black text-[11px] uppercase tracking-tighter">VERSUS CPU</h3>
           </button>
           <button onClick={() => onStart(4)} className="aspect-square bg-slate-900 rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-white shadow-2xl active:scale-95 transition-all border-b-[6px] border-black">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-4xl">👥</span>
              </div>
              <h3 className="font-black text-[11px] uppercase tracking-tighter text-center leading-none">LOCAL PARTY</h3>
           </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button onClick={onOpenSpin} className="bg-white rounded-3xl p-5 flex items-center space-x-4 border border-slate-200 shadow-sm active:scale-95 transition-all">
              <div className="w-12 h-12 bg-yellow-50 rounded-2xl flex items-center justify-center text-2xl">🎡</div>
              <div className="text-left">
                <span className="font-black text-[8px] uppercase block opacity-40 mb-1 leading-none">DAILY</span>
                <span className="font-black text-xs uppercase block tracking-tighter">LUCKY SPIN</span>
              </div>
           </button>
           <button onClick={onOpenPrivate} className="bg-white rounded-3xl p-5 flex items-center space-x-4 border border-slate-200 shadow-sm active:scale-95 transition-all">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl">🗝️</div>
              <div className="text-left">
                <span className="font-black text-[8px] uppercase block opacity-40 mb-1 leading-none">FRIENDS</span>
                <span className="font-black text-xs uppercase block tracking-tighter">PRIVATE ROOM</span>
              </div>
           </button>
        </div>

        <footer className="py-12 text-center space-y-5">
            <div className="flex justify-center space-x-8 text-[10px] font-black uppercase text-slate-400">
               <button onClick={() => setShowHowTo(true)} className="hover:text-indigo-600 transition-colors">Arena Guide</button>
               <button onClick={() => setShowLegal(true)} className="hover:text-indigo-600 transition-colors">Legal Info</button>
               <button onClick={onClaimDaily} className="hover:text-indigo-600 transition-colors">Daily Gift</button>
            </div>
            <div className="opacity-20 flex flex-col items-center">
              <p className="text-[7px] font-black text-slate-900 uppercase tracking-[0.3em]">{LEGAL_CONTENT.copyright}</p>
            </div>
        </footer>
      </div>

      {showHowTo && (
        <div className="fixed inset-0 z-[1000] bg-white flex flex-col p-8 overflow-y-auto animate-slide-up">
           <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black italic uppercase text-slate-950">Arena Guide</h2>
              <button onClick={() => { soundManager.play('click'); setShowHowTo(false); }} className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl">✕</button>
           </div>
           <div className="space-y-6 text-slate-600 text-sm font-medium">
              {ArenaRules.map((rule, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <h4 className="font-black uppercase text-xs mb-2 text-indigo-600">{rule.title}</h4>
                  <p className="leading-relaxed">{rule.desc}</p>
                </div>
              ))}
           </div>
           <button onClick={() => { soundManager.play('click'); setShowHowTo(false); }} className="mt-12 bg-indigo-600 text-white py-6 rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95 transition-transform">Back to Lobby</button>
        </div>
      )}

      {showLegal && (
        <div className="fixed inset-0 z-[100000] bg-black/85 flex items-center justify-center p-6 backdrop-blur-md animate-fade-in">
           <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-sm text-center shadow-2xl relative overflow-hidden">
              <h3 className="text-xl font-black italic uppercase text-indigo-600 mb-6 tracking-tighter">Legal Hub</h3>
              <div className="h-px bg-slate-100 w-full mb-6" />
              <div className="text-left text-[11px] leading-relaxed text-slate-600 space-y-4 max-h-[350px] overflow-y-auto pr-2 mb-8 custom-scrollbar">
                <p><strong>Disclaimer:</strong> {LEGAL_CONTENT.disclaimer}</p>
                <p><strong>Fair Play:</strong> {LEGAL_CONTENT.fairPlay}</p>
                <p><strong>Copyright:</strong> {LEGAL_CONTENT.copyright}</p>
                <p><strong>Shop Policy:</strong> {LEGAL_CONTENT.shopPolicy}</p>
                <p><strong>Age Restriction:</strong> {LEGAL_CONTENT.ageRating}</p>
              </div>
              <button 
                onClick={() => { soundManager.play('click'); setShowLegal(false); }} 
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase text-xs shadow-xl active:scale-95 transition-transform"
              >
                I Agree
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
