import React from 'react';

interface ChatOverlayProps {
  onSend: (c: { text?: string, emoji?: string }) => void;
}

const ChatOverlay: React.FC<ChatOverlayProps> = ({ onSend }) => {
  const messages = ["GG!", "Hurry up!", "Nice move!", "Unlucky!", "Thanks!", "Hello!"];
  const emojis = ["🔥", "😂", "😡", "👍", "👎", "😱"];

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-2xl border-2 border-indigo-600 space-y-4">
       <div className="grid grid-cols-6 gap-2">
          {emojis.map(e => <button key={e} onClick={() => onSend({ emoji: e })} className="text-2xl p-2 active:scale-90 hover:bg-slate-50 rounded-lg">{e}</button>)}
       </div>
       <div className="h-px bg-slate-100" />
       <div className="grid grid-cols-2 gap-2">
          {messages.map(m => <button key={m} onClick={() => onSend({ text: m })} className="bg-indigo-50 text-indigo-600 py-3 rounded-xl font-black text-[10px] uppercase tracking-wider active:scale-95 transition-transform">{m}</button>)}
       </div>
    </div>
  );
};

export default ChatOverlay;