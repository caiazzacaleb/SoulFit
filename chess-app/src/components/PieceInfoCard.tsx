import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieceType } from '../types/chess';
import { PIECE_INFO } from '../constants/pieceInfo';

interface Props {
  pieceType: PieceType | null;
  pieceColor: 'w' | 'b' | null;
  onClose: () => void;
}

export default function PieceInfoCard({ pieceType, pieceColor: _pieceColor, onClose }: Props) {
  const info = pieceType ? PIECE_INFO[pieceType] : null;

  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.95 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{info.symbol}</span>
              <div>
                <h3 className="text-xl font-bold text-white">{info.name}</h3>
                <span className="text-amber-400 font-semibold text-sm">
                  Value: {info.value === Infinity ? '∞ (priceless)' : `${info.value} point${info.value !== 1 ? 's' : ''}`}
                </span>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-lg font-bold">✕</button>
          </div>

          <p className="text-slate-300 text-sm mb-4 leading-relaxed">{info.description}</p>

          <div className="mb-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Movement</h4>
            <ul className="space-y-1">
              {info.movement.map((m, i) => (
                <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">→</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>

          {info.specialMoves && info.specialMoves.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Special Moves</h4>
              <ul className="space-y-1">
                {info.specialMoves.map((m, i) => (
                  <li key={i} className="text-amber-300 text-sm flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">★</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Strengths</h4>
              <ul className="space-y-1">
                {info.strengths.map((s, i) => (
                  <li key={i} className="text-green-400 text-xs flex items-start gap-1.5">
                    <span className="mt-0.5">✓</span>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Weaknesses</h4>
              <ul className="space-y-1">
                {info.weaknesses.map((w, i) => (
                  <li key={i} className="text-red-400 text-xs flex items-start gap-1.5">
                    <span className="mt-0.5">!</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Tips</h4>
            <ul className="space-y-1">
              {info.tips.map((t, i) => (
                <li key={i} className="text-slate-300 text-xs flex items-start gap-2 bg-slate-700 bg-opacity-50 rounded-lg p-2">
                  <span className="text-amber-400">💡</span>{t}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
