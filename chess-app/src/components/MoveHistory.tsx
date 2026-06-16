import React, { useRef, useEffect } from 'react';
import { MoveRecord } from '../types/chess';

interface Props {
  moves: MoveRecord[];
}

const QUALITY_ICONS: Record<string, string> = {
  excellent: '⭐',
  good: '✓',
  neutral: '·',
  risky: '⚠',
  blunder: '✗',
};

const QUALITY_COLORS: Record<string, string> = {
  excellent: 'text-green-400',
  good: 'text-blue-400',
  neutral: 'text-slate-500',
  risky: 'text-yellow-400',
  blunder: 'text-red-400',
};

export default function MoveHistory({ moves }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [moves.length]);

  const pairs: [MoveRecord, MoveRecord | undefined][] = [];
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push([moves[i], moves[i + 1]]);
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
      <div className="px-4 py-2 border-b border-slate-700 flex items-center gap-2">
        <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Move History</span>
      </div>
      <div className="max-h-48 overflow-y-auto p-2">
        {pairs.length === 0 ? (
          <p className="text-slate-600 text-xs text-center py-4">No moves yet</p>
        ) : (
          <div className="space-y-0.5">
            {pairs.map(([white, black], i) => (
              <div key={i} className="flex items-center gap-1 text-xs">
                <span className="text-slate-600 w-5 text-right">{i + 1}.</span>
                <div className="flex-1 flex gap-1">
                  <span className={`flex items-center gap-0.5 px-2 py-0.5 rounded bg-slate-700 bg-opacity-50 ${QUALITY_COLORS[white.quality]}`}>
                    <span className="font-mono text-white">{white.san}</span>
                    <span className="ml-1">{QUALITY_ICONS[white.quality]}</span>
                  </span>
                  {black && (
                    <span className={`flex items-center gap-0.5 px-2 py-0.5 rounded bg-slate-700 bg-opacity-30 ${QUALITY_COLORS[black.quality]}`}>
                      <span className="font-mono text-white">{black.san}</span>
                      <span className="ml-1">{QUALITY_ICONS[black.quality]}</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
