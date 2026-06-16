export type GameMode = 'menu' | 'learn' | 'guided' | 'freeplay' | 'puzzle' | 'tutorial';
export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
export type PieceColor = 'w' | 'b';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface PieceInfo {
  name: string;
  symbol: string;
  value: number;
  description: string;
  movement: string[];
  specialMoves?: string[];
  strengths: string[];
  weaknesses: string[];
  tips: string[];
  emoji: string;
}

export interface MoveExplanation {
  move: string;
  explanation: string;
  quality: 'excellent' | 'good' | 'neutral' | 'risky' | 'blunder';
  tip?: string;
  concepts?: string[];
}

export interface GameState {
  fen: string;
  pgn: string;
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isDraw: boolean;
  turn: 'w' | 'b';
  moveHistory: MoveRecord[];
  capturedPieces: CapturedPieces;
}

export interface MoveRecord {
  san: string;
  from: string;
  to: string;
  piece: string;
  captured?: string;
  promotion?: string;
  explanation: string;
  quality: string;
  moveNumber: number;
  color: 'w' | 'b';
}

export interface CapturedPieces {
  w: string[];
  b: string[];
}

export interface IllegalMoveInfo {
  from: string;
  to: string;
  reason: string;
  piece: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  fen?: string;
  highlightSquares?: string[];
  arrows?: Arrow[];
  action?: 'click' | 'move' | 'observe';
  targetSquare?: string;
}

export interface Arrow {
  from: string;
  to: string;
  color?: string;
}

export interface HintInfo {
  from: string;
  to: string;
  san: string;
  explanation: string;
  quality: 'excellent' | 'good' | 'interesting';
}
