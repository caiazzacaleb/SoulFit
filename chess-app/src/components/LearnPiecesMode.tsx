import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieceType } from '../types/chess';
import { PIECE_INFO } from '../constants/pieceInfo';

interface Props {
  onBack: () => void;
}

const PIECE_ORDER: PieceType[] = ['p', 'n', 'b', 'r', 'q', 'k'];

export default function LearnPiecesMode({ onBack }: Props) {
  const [selected, setSelected] = useState<PieceType>('p');
  const info = PIECE_INFO[selected];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-slate-800">
        <button onClick={onBack} className="text-slate-500 hover:text-white transition-colors">← Back</button>
        <h1 className="text-white font-bold text-xl">Learn the Pieces</h1>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-0">
        {/* Piece selector */}
        <div className="lg:w-72 border-b lg:border-b-0 lg:border-r border-slate-800 p-4">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-3">Select a Piece</p>
          <div className="grid grid-cols-6 lg:grid-cols-2 gap-2">
            {PIECE_ORDER.map(pt => {
              const pi = PIECE_INFO[pt];
              return (
                <motion.button
                  key={pt}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelected(pt)}
                  className={`flex flex-col items-center p-3 rounded-xl transition-colors ${
                    selected === pt
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  <span className="text-3xl mb-1">{pi.symbol}</span>
                  <span className="text-xs font-medium">{pi.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Piece detail */}
        <div className="flex-1 p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-8xl">{info.symbol}</span>
                <div>
                  <h2 className="text-4xl font-bold text-white">{info.name}</h2>
                  <span className="text-amber-400 font-semibold">
                    {info.value === Infinity ? 'Priceless (game ends)' : `Worth ${info.value} point${info.value !== 1 ? 's' : ''}`}
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-lg leading-relaxed mb-8">{info.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <span>🎯</span> How It Moves
                  </h3>
                  <ul className="space-y-2">
                    {info.movement.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                        <span className="text-blue-400 mt-0.5 font-bold">→</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>

                {info.specialMoves && info.specialMoves.length > 0 && (
                  <div className="bg-amber-900 bg-opacity-20 border border-amber-500 border-opacity-30 rounded-2xl p-5">
                    <h3 className="text-amber-300 font-semibold mb-3 flex items-center gap-2">
                      <span>⭐</span> Special Moves
                    </h3>
                    <ul className="space-y-2">
                      {info.specialMoves.map((m, i) => (
                        <li key={i} className="text-amber-200 text-sm leading-relaxed">{m}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-green-900 bg-opacity-20 border border-green-500 border-opacity-30 rounded-2xl p-5">
                  <h3 className="text-green-300 font-semibold mb-3 flex items-center gap-2">
                    <span>💪</span> Strengths
                  </h3>
                  <ul className="space-y-1">
                    {info.strengths.map((s, i) => (
                      <li key={i} className="text-green-200 text-sm flex items-start gap-2">
                        <span>✓</span>{s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-900 bg-opacity-20 border border-red-500 border-opacity-30 rounded-2xl p-5">
                  <h3 className="text-red-300 font-semibold mb-3 flex items-center gap-2">
                    <span>⚠️</span> Weaknesses
                  </h3>
                  <ul className="space-y-1">
                    {info.weaknesses.map((w, i) => (
                      <li key={i} className="text-red-200 text-sm flex items-start gap-2">
                        <span>!</span>{w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <span>💡</span> Pro Tips
                </h3>
                <ul className="space-y-3">
                  {info.tips.map((t, i) => (
                    <li key={i} className="text-slate-300 text-sm leading-relaxed flex items-start gap-3 bg-slate-700 bg-opacity-50 rounded-xl p-3">
                      <span className="text-amber-400 text-base mt-0.5">💡</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-between">
                {PIECE_ORDER.indexOf(selected) > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setSelected(PIECE_ORDER[PIECE_ORDER.indexOf(selected) - 1])}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl text-sm transition-colors"
                  >
                    ← {PIECE_INFO[PIECE_ORDER[PIECE_ORDER.indexOf(selected) - 1]].name}
                  </motion.button>
                )}
                {PIECE_ORDER.indexOf(selected) < PIECE_ORDER.length - 1 && (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setSelected(PIECE_ORDER[PIECE_ORDER.indexOf(selected) + 1])}
                    className="ml-auto bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm transition-colors"
                  >
                    Next: {PIECE_INFO[PIECE_ORDER[PIECE_ORDER.indexOf(selected) + 1]].name} →
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
