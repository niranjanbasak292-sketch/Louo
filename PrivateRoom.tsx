import React, { useState } from 'react';

interface PrivateRoomProps {
  onJoin: (code: string) => void;
  onCreate: () => void;
  onClose: () => void;
  generatedCode?: string;
}

const PrivateRoom: React.FC<PrivateRoomProps> = ({ onJoin, onCreate, onClose, generatedCode }) => {
  const [inputCode, setInputCode] = useState('');

  return (
    <div className="fixed inset-0 z-[200] bg-indigo-900/95 flex items-center justify-center p-6 backdrop-blur-sm">
      <div className="bg-white rounded-[3rem] p-8 w-full max-w-sm space-y-8 shadow-2xl animate-slide-up">
        <div className="text-center">
          <h2 className="text-3xl font-black text-indigo-950 italic">PRIVATE TABLE</h2>
          <p className="text-indigo-400 text-xs font-bold uppercase mt-1">Play with friends</p>
        </div>
        
        {generatedCode ? (
          <div className="text-center space-y-4">
            <p className="text-gray-500 font-bold text-sm uppercase">Share this code</p>
            <div className="text-5xl font-black text-indigo-600 tracking-[0.5em] bg-indigo-50 py-6 rounded-3xl border-2 border-dashed border-indigo-200">
              {generatedCode}
            </div>
            <p className="text-xs text-indigo-400 font-bold px-4">Wait for your friends to enter this code on their device.</p>
            <div className="flex justify-center space-x-4 pt-4">
               <button onClick={onClose} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">START GAME</button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-3">
              <input 
                type="text" 
                maxLength={6} 
                value={inputCode} 
                onChange={(e) => setInputCode(e.target.value.toUpperCase())} 
                placeholder="6-DIGIT CODE" 
                className="w-full bg-indigo-50 border-2 border-indigo-100 p-5 rounded-3xl text-center text-2xl font-black text-indigo-900 focus:outline-none focus:border-indigo-400" 
              />
              <button 
                onClick={() => inputCode.length === 6 && onJoin(inputCode)} 
                disabled={inputCode.length !== 6} 
                className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-black text-lg disabled:opacity-30 shadow-xl shadow-indigo-600/20"
              >
                JOIN TABLE
              </button>
            </div>
            <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold">OR</span>
                <div className="flex-grow border-t border-slate-200"></div>
            </div>
            <button 
              onClick={onCreate} 
              className="w-full border-2 border-indigo-600 text-indigo-600 py-5 rounded-3xl font-black text-lg hover:bg-indigo-50 transition-colors"
            >
              CREATE TABLE
            </button>
            <button onClick={onClose} className="w-full text-slate-400 font-bold text-sm uppercase tracking-widest">Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrivateRoom;