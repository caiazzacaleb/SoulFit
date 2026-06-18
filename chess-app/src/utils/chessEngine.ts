import { Chess, Move } from 'chess.js';
import { PIECE_VALUES } from '../constants/pieceInfo';
import { PieceType } from '../types/chess';

function evaluatePosition(chess: Chess): number {
  if (chess.isCheckmate()) return chess.turn() === 'w' ? -10000 : 10000;
  if (chess.isDraw()) return 0;

  let score = 0;
  const board = chess.board();

  const centerBonus: Record<string, number> = {
    d4: 0.3, d5: 0.3, e4: 0.3, e5: 0.3,
    c3: 0.1, c4: 0.1, c5: 0.1, c6: 0.1,
    d3: 0.1, d6: 0.1, e3: 0.1, e6: 0.1,
    f3: 0.1, f4: 0.1, f5: 0.1, f6: 0.1,
  };

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;
      const val = PIECE_VALUES[piece.type as PieceType] ?? 0;
      const file = String.fromCharCode(97 + c);
      const rank = 8 - r;
      const sq = `${file}${rank}`;
      const bonus = centerBonus[sq] ?? 0;
      const pieceScore = val + bonus;
      score += piece.color === 'w' ? pieceScore : -pieceScore;
    }
  }

  return score;
}

function minimax(chess: Chess, depth: number, alpha: number, beta: number, maximizing: boolean): number {
  if (depth === 0 || chess.isGameOver()) return evaluatePosition(chess);

  const moves = chess.moves({ verbose: true });
  if (maximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      chess.move(move);
      const eval_ = minimax(chess, depth - 1, alpha, beta, false);
      chess.undo();
      maxEval = Math.max(maxEval, eval_);
      alpha = Math.max(alpha, eval_);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      chess.move(move);
      const eval_ = minimax(chess, depth - 1, alpha, beta, true);
      chess.undo();
      minEval = Math.min(minEval, eval_);
      beta = Math.min(beta, eval_);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export function getBestMove(chess: Chess, depth: number = 2): Move | null {
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  let bestMove = moves[0];
  let bestEval = chess.turn() === 'w' ? -Infinity : Infinity;
  const maximizing = chess.turn() === 'w';

  for (const move of moves) {
    chess.move(move);
    const eval_ = minimax(chess, depth - 1, -Infinity, Infinity, !maximizing);
    chess.undo();

    if (maximizing ? eval_ > bestEval : eval_ < bestEval) {
      bestEval = eval_;
      bestMove = move;
    }
  }

  return bestMove;
}

export function getHintMove(chess: Chess): Move | null {
  return getBestMove(chess, 2);
}
