import React from 'react';
import { CapturedPieces as CapturedPiecesType } from '../types/chess';

interface Props {
  captured: CapturedPiecesType;
}

const PIECE_SYMBOLS: Record<string, string> = {
  p: '♟', r: '♜', n: '♞', b: '♝', q: '♛', k: '♚',
};
const PIECE_VALUES: Record<string, number> = {
  p: 1, r: 5, n: 3, b: 3, q: 9, k: 0,
};

export default function CapturedPieces({ captured }: Props) {
  const whiteScore = captured.w.reduce((sum, p) => sum + (PIECE_VALUES[p] || 0), 0);
  const blackScore = captured.b.reduce((sum, p) => sum + (PIECE_VALUES[p] || 0), 0);
  const advantage = whiteScore - blackScore;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 space-y-2">
      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Captured Pieces</div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-white text-xs mr-2">White captures:</span>
          <span className="text-xl">{captured.w.map(p => PIECE_SYMBOLS[p] || '').join('')}</span>
          {whiteScore > 0 && <span className="text-green-400 text-xs">+{whiteScore}</span>}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-slate-300 text-xs mr-2">Black captures:</span>
          <span className="text-xl">{captured.b.map(p => PIECE_SYMBOLS[p] || '').join('')}</span>
          {blackScore > 0 && <span className="text-green-400 text-xs">+{blackScore}</span>}
        </div>
      </div>
      {advantage !== 0 && (
        <div className={`text-xs font-semibold ${advantage > 0 ? 'text-white' : 'text-slate-300'}`}>
          {advantage > 0 ? 'White' : 'Black'} is ahead by {Math.abs(advantage)} point{Math.abs(advantage) !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
