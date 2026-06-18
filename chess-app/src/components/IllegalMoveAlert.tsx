import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IllegalMoveInfo } from '../types/chess';

interface Props {
  info: IllegalMoveInfo | null;
  onClose: () => void;
}

export default function IllegalMoveAlert({ info, onClose }: Props) {
  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-red-900 bg-opacity-30 border border-red-500 border-opacity-40 rounded-xl p-4"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-red-400 text-lg">🚫</span>
              <span className="text-red-400 font-semibold text-sm">Illegal Move</span>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-sm">✕</button>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{info.reason}</p>
          <div className="mt-3 bg-slate-800 bg-opacity-60 rounded-lg p-2">
            <p className="text-slate-400 text-xs">
              💡 <span className="text-amber-300">Tip:</span> Click any piece to see its legal moves highlighted on the board.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
