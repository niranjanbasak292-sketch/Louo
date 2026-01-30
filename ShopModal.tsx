
import React from 'react';

interface ShopModalProps {
  onBuy: (amount: number) => void;
  onClose: () => void;
}

const ShopModal: React.FC<ShopModalProps> = ({ onBuy, onClose }) => {
  const packs = [
    { coins: 1000, label: '1,000 Starter Bundle', desc: 'Free Virtual Claim' },
    { coins: 5000, label: '5,000 Arena Bundle', popular: true, desc: 'Free Virtual Claim' },
    { coins: 25000, label: '25,000 Elite Bundle', desc: 'Free Virtual Claim' },
  ];

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/98 flex flex-col p-8 animate-slide-up overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">Arena Shop</h2>
          <p className="text-indigo-400 text-[9px] font-bold uppercase tracking-widest">Claim Free Virtual Items</p>
        </div>
        <button onClick={onClose} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-lg text-white">✕</button>
      </div>
      
      <div className="mb-6 p-5 bg-yellow-500/5 border border-yellow-500/10 rounded-3xl text-center">
        <p className="text-[9px] text-yellow-500 font-black uppercase tracking-widest leading-relaxed">
          VIRTUAL COINS ONLY – NO REAL MONEY, NO PURCHASES.<br/>
          CLAIM FREE REWARDS FOR IN-GAME ENTERTAINMENT.
        </p>
      </div>

      <div className="space-y-4">
        {packs.map(p => (
          <div key={p.coins} className={`p-5 rounded-3xl border border-white/10 flex justify-between items-center ${p.popular ? 'bg-indigo-600/20 border-indigo-500/50' : 'bg-white/5'}`}>
             <div className="flex items-center space-x-4">
                <span className="text-3xl">🎲</span>
                <div>
                   <h3 className="text-sm font-black text-white leading-tight">{p.label}</h3>
                   <p className="text-[8px] opacity-60 font-black uppercase text-white tracking-widest">{p.desc}</p>
                </div>
             </div>
             <button onClick={() => onBuy(p.coins)} className="bg-white text-slate-900 px-5 py-2 rounded-xl font-black shadow-lg hover:scale-105 transition-transform active:scale-95 text-[9px] uppercase tracking-wider">CLAIM FREE</button>
          </div>
        ))}
      </div>

      <section className="mt-8 p-6 bg-slate-900/60 rounded-3xl border border-white/5 text-[10px] text-slate-400 leading-relaxed space-y-4 shadow-inner">
          <div className="space-y-2">
            <p className="text-white font-black uppercase tracking-widest text-[8px]">🆓 100% Free Virtual Items</p>
            <p className="opacity-80 font-medium leading-relaxed">
              All bundles and rewards in this section are <strong>completely free</strong>. No payment, purchase, or real money is required.
            </p>
          </div>
          <hr className="border-white/5" />
          <div className="space-y-2">
            <p className="text-white font-black uppercase tracking-widest text-[8px]">🎰 Result Generation</p>
            <p className="opacity-80 font-medium leading-relaxed">
              Virtual coin results from spins or matches are generated randomly by algorithms. They have no real-world value and cannot be withdrawn or transferred.
            </p>
          </div>
      </section>
      
      <div className="mt-auto py-10 text-center">
        <p className="text-[9px] text-white/20 font-black uppercase tracking-[0.2em] leading-relaxed">
          Dice Arena Independent Indie Games Studio
        </p>
      </div>
    </div>
  );
};

export default ShopModal;
