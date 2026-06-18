import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  onUndo: () => void;
  onRestart: () => void;
  onHint: () => void;
  onBackToMenu: () => void;
  showLegalMoves: boolean;
  onToggleLegalMoves: (v: boolean) => void;
  beginnerMode: boolean;
  onToggleBeginnerMode: (v: boolean) => void;
  isThinking: boolean;
  canUndo: boolean;
}

export default function GameControls({
  onUndo, onRestart, onHint, onBackToMenu,
  showLegalMoves, onToggleLegalMoves,
  beginnerMode, onToggleBeginnerMode,
  isThinking, canUndo,
}: Props) {
  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={onUndo} disabled={!canUndo || isThinking}
          className="flex-1 flex items-center justify-center gap-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-2 px-3 rounded-xl transition-colors"
        >
          ↩ Undo
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={onHint} disabled={isThinking}
          className="flex-1 flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-2 px-3 rounded-xl transition-colors"
        >
          💡 Hint
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={onRestart}
          className="flex-1 flex items-center justify-center gap-1.5 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-2 px-3 rounded-xl transition-colors"
        >
          ↺ Restart
        </motion.button>
      </div>

      <div className="space-y-2">
        <label className="flex items-center justify-between bg-slate-800 rounded-xl p-3 border border-slate-700 cursor-pointer">
          <span className="text-sm text-slate-300">Show Legal Moves</span>
          <div
            onClick={() => onToggleLegalMoves(!showLegalMoves)}
            className={`relative w-10 h-5 rounded-full transition-colors ${showLegalMoves ? 'bg-blue-500' : 'bg-slate-600'}`}
          >
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${showLegalMoves ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
        </label>
        <label className="flex items-center justify-between bg-slate-800 rounded-xl p-3 border border-slate-700 cursor-pointer">
          <span className="text-sm text-slate-300">Beginner Mode</span>
          <div
            onClick={() => onToggleBeginnerMode(!beginnerMode)}
            className={`relative w-10 h-5 rounded-full transition-colors ${beginnerMode ? 'bg-green-500' : 'bg-slate-600'}`}
          >
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${beginnerMode ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
        </label>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        onClick={onBackToMenu}
        className="w-full text-slate-500 hover:text-slate-300 text-sm py-2 transition-colors"
      >
        ← Back to Menu
      </motion.button>
    </div>
  );
}
