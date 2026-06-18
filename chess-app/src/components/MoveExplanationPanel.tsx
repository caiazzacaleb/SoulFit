import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  explanation: string;
  quality?: string;
  tip?: string;
}

const QUALITY_CONFIG: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  excellent: { label: 'Excellent!', color: 'text-green-400', bg: 'bg-green-500 bg-opacity-10 border-green-500 border-opacity-30', icon: '⭐' },
  good: { label: 'Good move', color: 'text-blue-400', bg: 'bg-blue-500 bg-opacity-10 border-blue-500 border-opacity-30', icon: '👍' },
  neutral: { label: 'Okay', color: 'text-slate-400', bg: 'bg-slate-700 border-slate-600', icon: '○' },
  risky: { label: 'Risky!', color: 'text-yellow-400', bg: 'bg-yellow-500 bg-opacity-10 border-yellow-500 border-opacity-30', icon: '⚠️' },
  blunder: { label: 'Blunder!', color: 'text-red-400', bg: 'bg-red-500 bg-opacity-10 border-red-500 border-opacity-30', icon: '❌' },
};

export default function MoveExplanationPanel({ explanation, quality = 'neutral', tip }: Props) {
  const config = QUALITY_CONFIG[quality] || QUALITY_CONFIG.neutral;

  return (
    <AnimatePresence mode="wait">
      {explanation && (
        <motion.div
          key={explanation}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className={`rounded-xl border p-4 ${config.bg}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span>{config.icon}</span>
            <span className={`text-sm font-semibold ${config.color}`}>{config.label}</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{explanation}</p>
          {tip && (
            <div className="mt-3 flex items-start gap-2 bg-slate-800 bg-opacity-60 rounded-lg p-2">
              <span className="text-amber-400 text-xs mt-0.5">💡</span>
              <p className="text-amber-200 text-xs leading-relaxed">{tip}</p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
