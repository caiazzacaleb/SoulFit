import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameState, PieceType, IllegalMoveInfo, HintInfo } from '../types/chess';
import PieceInfoCard from './PieceInfoCard';
import MoveExplanationPanel from './MoveExplanationPanel';
import IllegalMoveAlert from './IllegalMoveAlert';
import MoveHistory from './MoveHistory';
import CapturedPieces from './CapturedPieces';
import GameControls from './GameControls';

interface Props {
  gameState: GameState;
  selectedPiece: { type: PieceType; color: 'w' | 'b' } | null;
  illegalMove: IllegalMoveInfo | null;
  hint: HintInfo | null;
  lastMoveExplanation: string;
  isThinking: boolean;
  showLegalMoves: boolean;
  beginnerMode: boolean;
  onUndo: () => void;
  onRestart: () => void;
  onHint: () => void;
  onBackToMenu: () => void;
  onToggleLegalMoves: (v: boolean) => void;
  onToggleBeginnerMode: (v: boolean) => void;
  onClearIllegalMove: () => void;
  onClearHint: () => void;
  onClosePieceCard: () => void;
}

export default function SidePanel({
  gameState, selectedPiece, illegalMove, hint, lastMoveExplanation,
  isThinking, showLegalMoves, beginnerMode,
  onUndo, onRestart, onHint, onBackToMenu,
  onToggleLegalMoves, onToggleBeginnerMode,
  onClearIllegalMove, onClearHint, onClosePieceCard,
}: Props) {

  const turnColor = gameState.turn === 'w' ? 'text-white' : 'text-slate-300';

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto pr-1">
      {/* Status */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`text-lg font-bold ${turnColor}`}>
              {gameState.isCheckmate ? '🏁 Checkmate!' :
               gameState.isStalemate ? '🤝 Stalemate!' :
               gameState.isDraw ? '🤝 Draw!' :
               gameState.isCheck ? '⚡ Check!' :
               isThinking ? '🤔 AI thinking...' :
               gameState.turn === 'w' ? 'White to move' : 'Black to move'}
            </span>
          </div>
          {gameState.isCheck && !gameState.isCheckmate && (
            <span className="bg-red-500 bg-opacity-20 border border-red-500 border-opacity-40 text-red-400 text-xs px-2 py-0.5 rounded-full">
              CHECK
            </span>
          )}
        </div>
        {gameState.isCheckmate && (
          <p className="text-slate-400 text-sm mt-1">
            {gameState.turn === 'w' ? 'Black' : 'White'} wins! The game is over.
          </p>
        )}
      </div>

      {/* Illegal move alert */}
      <IllegalMoveAlert info={illegalMove} onClose={onClearIllegalMove} />

      {/* Hint */}
      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-amber-900 bg-opacity-30 border border-amber-500 border-opacity-40 rounded-xl p-4"
          >
            <div className="flex items-start justify-between mb-1">
              <span className="text-amber-400 font-semibold text-sm">💡 Hint</span>
              <button onClick={onClearHint} className="text-slate-500 hover:text-white text-sm">✕</button>
            </div>
            <p className="text-amber-100 font-mono text-sm mb-1">Try: {hint.san}</p>
            <p className="text-slate-300 text-xs leading-relaxed">{hint.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Piece info */}
      {selectedPiece && beginnerMode && (
        <PieceInfoCard
          pieceType={selectedPiece.type}
          pieceColor={selectedPiece.color}
          onClose={onClosePieceCard}
        />
      )}

      {/* Last move explanation */}
      {lastMoveExplanation && (
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-1">Last Move</div>
          <MoveExplanationPanel explanation={lastMoveExplanation} />
        </div>
      )}

      {/* Captured pieces */}
      <CapturedPieces captured={gameState.capturedPieces} />

      {/* Move history */}
      <MoveHistory moves={gameState.moveHistory} />

      {/* Controls */}
      <GameControls
        onUndo={onUndo}
        onRestart={onRestart}
        onHint={onHint}
        onBackToMenu={onBackToMenu}
        showLegalMoves={showLegalMoves}
        onToggleLegalMoves={onToggleLegalMoves}
        beginnerMode={beginnerMode}
        onToggleBeginnerMode={onToggleBeginnerMode}
        isThinking={isThinking}
        canUndo={gameState.moveHistory.length > 0}
      />
    </div>
  );
}
