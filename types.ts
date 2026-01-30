export type Color = 'red' | 'green' | 'yellow' | 'blue';

export interface Pawn {
  id: string;
  color: Color;
  position: number; // -1: home, 0-51: track, 52-57: home stretch
  isHome: boolean;
}

export interface Player {
  color: Color;
  name: string;
  pawns: Pawn[];
  isBot: boolean;
  score: number;
  hasFinished: boolean;
}

export enum GameStatus {
  LOBBY = 'LOBBY',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED',
  TOURNAMENT = 'TOURNAMENT',
  STORE = 'STORE',
  SPIN = 'SPIN',
  PRIVATE_ROOM = 'PRIVATE_ROOM'
}

export interface GameState {
  status: GameStatus;
  players: Player[];
  currentPlayerIndex: number;
  diceValue: number;
  isRolling: boolean;
  winners: Color[];
  lastAction: string;
  canRoll: boolean;
  mustMove: boolean;
  roomCode?: string;
}

export interface ChatMessage {
  text?: string;
  emoji?: string;
  senderColor: Color;
  timestamp: number;
}

export interface TournamentTier {
  id: string;
  name: string;
  entryFee: number;
  prize: number;
  players: number;
  color: string;
}