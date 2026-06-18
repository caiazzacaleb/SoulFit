import React from 'react';
import { motion } from 'framer-motion';
import { GameMode } from '../types/chess';

interface Props {
  onSelectMode: (mode: GameMode) => void;
}

const MODES = [
  {
    id: 'learn' as GameMode,
    title: 'Learn the Pieces',
    description: 'Discover how each piece moves with interactive explanations',
    icon: '🎓',
    color: 'from-blue-500 to-blue-700',
    badge: 'Beginner',
  },
  {
    id: 'guided' as GameMode,
    title: 'Guided Game',
    description: 'Play a full game with step-by-step coaching after every move',
    icon: '🧭',
    color: 'from-green-500 to-green-700',
    badge: 'Recommended',
  },
  {
    id: 'freeplay' as GameMode,
    title: 'Free Play',
    description: 'Play freely against the AI with hints available on demand',
    icon: '♟️',
    color: 'from-purple-500 to-purple-700',
    badge: null,
  },
  {
    id: 'tutorial' as GameMode,
    title: 'Interactive Lessons',
    description: 'Learn check, checkmate, castling, en passant, and more',
    icon: '📚',
    color: 'from-amber-500 to-amber-700',
    badge: 'New',
  },
  {
    id: 'puzzle' as GameMode,
    title: 'Puzzles',
    description: 'Sharpen your skills with tactical puzzles',
    icon: '🧩',
    color: 'from-red-500 to-red-700',
    badge: null,
  },
];

export default function GameModeSelector({ onSelectMode }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center px-4 py-8 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 sm:mb-10"
      >
        <div className="text-5xl sm:text-7xl mb-3">♔</div>
        <h1 className="text-3xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">Chess Academy</h1>
        <p className="text-slate-400 text-sm sm:text-lg max-w-sm sm:max-w-xl px-2">
          Learn chess from zero — interactive lessons, guided play, and coaching after every move.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 max-w-5xl w-full">
        {MODES.map((mode, i) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectMode(mode.id)}
            className={`relative bg-gradient-to-br ${mode.color} p-4 sm:p-6 rounded-2xl text-left shadow-lg active:opacity-80 transition-opacity overflow-hidden`}
          >
            {mode.badge && (
              <span className="absolute top-3 right-3 bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                {mode.badge}
              </span>
            )}
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{mode.icon}</div>
            <h3 className="text-base sm:text-xl font-bold text-white mb-1">{mode.title}</h3>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{mode.description}</p>
          </motion.button>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-slate-500 text-xs sm:text-sm mt-6 sm:mt-10"
      >
        No chess knowledge required • Learn at your own pace
      </motion.p>
    </div>
  );
}
