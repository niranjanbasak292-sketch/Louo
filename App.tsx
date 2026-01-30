import React, { useState, useEffect, useCallback } from 'react';
import { GameStatus, GameState, Player, Pawn } from './logic/types';
import { COLORS, COLOR_CONFIG } from './constants';
import Dashboard from './components/Dashboard';
import GameBoard from './components/GameBoard';
import Dice from './components/Dice';
import SpinWheel from './components/SpinWheel';
import ShopModal from './components/ShopModal';
import TournamentHub from './components/TournamentHub';
import PrivateRoom from './components/PrivateRoom';
import { canMovePawn, getCollision, getBotMove } from './logic/gameEngine';
import { soundManager } from './logic/soundManager';
import { LEGAL_CONTENT, VERSION } from './logic/vault';

const App: React.FC = () => {
  // --- persistent Storage Keys ---
  const STORAGE_COINS = 'DiceArena_coins';
  const STORAGE_SETTINGS = 'DiceArena_settings';
  const STORAGE_LEGAL = 'DiceArena_legal_agree';

  const [coins, setCoins] = useState(() => Number(localStorage.getItem(STORAGE_COINS)) || 5000);
  const [hasAgreed, setHasAgreed] = useState(() => localStorage.getItem(STORAGE_LEGAL) === 'true');
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem(STORAGE_SETTINGS);
    return saved ? JSON.parse(saved) : { volume: 50, muted: false, premiumStars: true };
  });

  const [gameState, setGameState] = useState<GameState>({
    status: GameStatus.LOBBY,
    players: [],
    currentPlayerIndex: 0,
    diceValue: 1,
    isRolling: false,
    winners: [],
    lastAction: 'Welcome to Arena',
    canRoll: true,
    mustMove: false,
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAudioUnlocked, setIsAudioUnlocked] = useState(false);

  // Sync with Storage
  useEffect(() => {
    localStorage.setItem(STORAGE_COINS, coins.toString());
    localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(settings));
    soundManager.setVolume(settings.volume);
    if (settings.muted !== soundManager.getMuteStatus()) soundManager.toggleMute();
  }, [coins, settings]);

  const handleStartGame = (playerCount: number) => {
    soundManager.play('click');
    const newPlayers: Player[] = COLORS.slice(0, 4).map((color, i) => ({
      color,
      name: i === 0 ? 'You' : `CPU ${i}`,
      isBot: i > 0,
      score: 0,
      hasFinished: false,
      pawns: Array.from({ length: 4 }).map((_, pi) => ({ 
        id: `${color}-${pi}`, 
        color, 
        position: -1, 
        isHome: false 
      })),
    }));
    setGameState({ 
      ...gameState, 
      status: GameStatus.PLAYING, 
      players: newPlayers, 
      currentPlayerIndex: 0, 
      winners: [], 
      canRoll: true, 
      mustMove: false 
    });
  };

  const unlockGame = () => {
    localStorage.setItem(STORAGE_LEGAL, 'true');
    setHasAgreed(true);
    soundManager.init();
    soundManager.play('click');
    setIsAudioUnlocked(true);
  };

  const handleDiceRoll = () => {
    if (!gameState.canRoll || gameState.isRolling) return;
    soundManager.play('roll');
    setGameState(prev => ({ ...prev, isRolling: true }));
    
    setTimeout(() => {
      soundManager.stop('roll');
      const roll = Math.floor(Math.random() * 6) + 1;
      if (roll === 6) soundManager.play('win');
      
      setGameState(prev => {
        const player = prev.players[prev.currentPlayerIndex];
        const moves = player.pawns.filter(p => canMovePawn(p, roll));
        if (moves.length === 0) {
          setTimeout(nextTurn, 1000);
          return { ...prev, diceValue: roll, isRolling: false, canRoll: false, lastAction: 'No possible moves' };
        }
        return { ...prev, diceValue: roll, isRolling: false, canRoll: false, mustMove: true, lastAction: 'Move a piece' };
      });
    }, 1000);
  };

  const nextTurn = useCallback(() => {
    setGameState(prev => {
      let nextIdx = (prev.currentPlayerIndex + 1) % prev.players.length;
      return { 
        ...prev, 
        currentPlayerIndex: nextIdx, 
        diceValue: 1, 
        canRoll: true, 
        mustMove: false, 
        lastAction: 'Next turn' 
      };
    });
  }, []);

  const movePawn = (pawn: Pawn) => {
    if (!gameState.mustMove) return;
    const roll = gameState.diceValue;
    if (!canMovePawn(pawn, roll)) return;

    soundManager.play('move');
    const players = [...gameState.players];
    const player = players[gameState.currentPlayerIndex];
    const pIdx = player.pawns.findIndex(p => p.id === pawn.id);
    const newPos = pawn.position === -1 ? 0 : pawn.position + roll;
    
    const collision = getCollision(pawn, newPos, players);
    if (collision) {
      soundManager.play('kill');
      players[collision.playerIdx].pawns[collision.pawnIdx].position = -1;
    }

    player.pawns[pIdx].position = newPos;
    if (newPos === 57) {
      player.pawns[pIdx].isHome = true;
      soundManager.play('finish');
    }

    setGameState(prev => ({ ...prev, players, mustMove: false, canRoll: roll === 6 || !!collision }));
    if (roll !== 6 && !collision) setTimeout(nextTurn, 600);
  };

  return (
    <div className="h-screen w-screen bg-slate-950 flex flex-col items-center">
      {/* 1. Splash & Legal Agreement */}
      {(!hasAgreed || !isAudioUnlocked) && (
        <div className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center p-8 text-center backdrop-blur-3xl">
           <div className="text-9xl mb-8 animate-float">🎲</div>
           <h1 className="text-5xl font-black italic tracking-tighter text-white mb-2 uppercase">Dice Arena</h1>
           <p className="text-indigo-400 font-bold text-[10px] tracking-[0.4em] mb-12 uppercase">Mobile Core v{VERSION}</p>
           
           <div className="bg-white/5 border border-white/10 p-6 rounded-3xl mb-12 max-w-xs">
              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                {LEGAL_CONTENT.disclaimer}<br/><br/>
                By clicking "Agree", you accept our fair RNG policy and virtual rewards system.
              </p>
           </div>
           
           <button onClick={unlockGame} className="bg-white text-slate-950 px-24 py-7 rounded-full font-black text-xl shadow-2xl active:scale-95 transition-all">I AGREE & START</button>
        </div>
      )}

      {/* 2. Main Lobby */}
      {gameState.status === GameStatus.LOBBY && (
        <Dashboard 
          onStart={handleStartGame} 
          coins={coins} 
          onOpenStore={() => setGameState(p => ({...p, status: GameStatus.STORE}))}
          onOpenSpin={() => setGameState(p => ({...p, status: GameStatus.SPIN}))}
          onOpenTournament={() => setGameState(p => ({...p, status: GameStatus.TOURNAMENT}))}
          onOpenPrivate={() => setGameState(p => ({...p, status: GameStatus.PRIVATE_ROOM}))}
          onClaimDaily={() => { setCoins(c => c + 1000); soundManager.play('win'); }}
        />
      )}

      {/* 3. Game View */}
      {gameState.status === GameStatus.PLAYING && (
        <div className="w-full h-full flex flex-col p-4 max-w-md relative">
          <header className="flex justify-between items-center mb-6 px-2">
            <button onClick={() => setGameState(p => ({...p, status: GameStatus.LOBBY}))} className="bg-white/10 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-white active:scale-90">Lobby</button>
            <div className="flex items-center space-x-3 bg-white px-5 py-2 rounded-2xl shadow-xl">
              <span className="text-lg">🪙</span>
              <span className="text-slate-900 font-black text-xs tabular-nums">{coins.toLocaleString()}</span>
            </div>
          </header>

          <GameBoard 
            players={gameState.players} 
            activeColor={gameState.players[gameState.currentPlayerIndex]?.color} 
            onPawnClick={movePawn} 
            canMove={gameState.mustMove}
            premiumStars={settings.premiumStars}
          />

          <div className="mt-8 bg-slate-900 p-8 rounded-[3rem] shadow-2xl flex justify-between items-center relative">
             <div className="relative">
                <button onClick={() => setIsSettingsOpen(!isSettingsOpen)} className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-2xl active:scale-90 transition-transform">⚙️</button>
                <div className={`settings-menu ${isSettingsOpen ? 'active' : ''}`}>
                    <h4 className="text-[12px] font-black uppercase text-white mb-6">Settings</h4>
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-slate-400 uppercase">Premium Stars</span>
                            <label className="switch">
                                <input type="checkbox" checked={settings.premiumStars} onChange={(e) => setSettings({...settings, premiumStars: e.target.checked})} />
                                <span className="slider"></span>
                            </label>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-slate-400 uppercase">Mute Audio</span>
                            <label className="switch">
                                <input type="checkbox" checked={settings.muted} onChange={() => setSettings({...settings, muted: !settings.muted})} />
                                <span className="slider"></span>
                            </label>
                        </div>
                    </div>
                    <button onClick={() => setIsSettingsOpen(false)} className="w-full mt-10 py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase text-slate-500">Close</button>
                </div>
             </div>

             <Dice value={gameState.diceValue} isRolling={gameState.isRolling} onClick={handleDiceRoll} disabled={!gameState.canRoll} color="bg-white" />

             <div className="text-right">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Live Action</p>
                <p className="text-[10px] font-black uppercase text-white italic truncate max-w-[80px]">{gameState.lastAction}</p>
             </div>
          </div>
        </div>
      )}

      {/* 4. Modals */}
      {gameState.status === GameStatus.SPIN && <SpinWheel onWin={(a) => { setCoins(c => c + a); setGameState(p => ({...p, status: GameStatus.LOBBY})); }} onClose={() => setGameState(p => ({...p, status: GameStatus.LOBBY}))} />}
      {gameState.status === GameStatus.STORE && <ShopModal onBuy={(a) => setCoins(c => c + a)} onClose={() => setGameState(p => ({...p, status: GameStatus.LOBBY}))} />}
      {gameState.status === GameStatus.TOURNAMENT && <TournamentHub coins={coins} onJoin={() => handleStartGame(4)} onClose={() => setGameState(p => ({...p, status: GameStatus.LOBBY}))} />}
      {gameState.status === GameStatus.PRIVATE_ROOM && <PrivateRoom onCreate={() => {}} onJoin={() => handleStartGame(4)} onClose={() => setGameState(p => ({...p, status: GameStatus.LOBBY}))} />}
    </div>
  );
};

export default App;