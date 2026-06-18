import React, { useState, useCallback } from 'react';
import { Chessboard } from 'react-chessboard';
import { Square } from 'chess.js';
import { motion, AnimatePresence } from 'framer-motion';
import { GameMode, PieceType } from '../types/chess';
import { useChessGame } from '../hooks/useChessGame';
import { PIECE_INFO } from '../constants/pieceInfo';
import PieceInfoCard from './PieceInfoCard';
import MoveExplanationPanel from './MoveExplanationPanel';
import IllegalMoveAlert from './IllegalMoveAlert';
import MoveHistory from './MoveHistory';
import CapturedPieces from './CapturedPieces';
import GameControls from './GameControls';

interface Props {
  mode: GameMode;
  onBackToMenu: () => void;
}

type MobileTab = 'coach' | 'history' | 'settings';

const QUALITY_CONFIG: Record<string, { label: string; color: string }> = {
  excellent: { label: 'Excellent!', color: 'text-green-400' },
  good: { label: 'Good move', color: 'text-blue-400' },
  neutral: { label: 'Okay', color: 'text-slate-400' },
  risky: { label: 'Risky!', color: 'text-yellow-400' },
  blunder: { label: 'Blunder!', color: 'text-red-400' },
};

export default function ChessGame({ mode, onBackToMenu }: Props) {
  const [beginnerMode, setBeginnerMode] = useState(true);
  const [selectedPieceInfo, setSelectedPieceInfo] = useState<{ type: PieceType; color: 'w' | 'b' } | null>(null);
  const [mobileTab, setMobileTab] = useState<MobileTab>('coach');

  const {
    gameState, selectedSquare, legalMoves, lastMove,
    illegalMoveInfo, hint, isThinking, showLegalMoves, lastMoveExplanation,
    chess, onSquareClick, onPieceDrop, undoMove, restartGame, getHint,
    setShowLegalMoves, setIllegalMoveInfo, setHint,
  } = useChessGame(true, true, beginnerMode);

  const handleSquareClick = useCallback((square: Square) => {
    const piece = chess.get(square);
    if (piece && beginnerMode) {
      setSelectedPieceInfo({ type: piece.type as PieceType, color: piece.color as 'w' | 'b' });
      setMobileTab('coach');
    }
    onSquareClick(square);
  }, [chess, beginnerMode, onSquareClick]);

  // Build custom square styles
  const customSquareStyles: Record<string, React.CSSProperties> = {};

  if (selectedSquare) {
    customSquareStyles[selectedSquare] = {
      backgroundColor: 'rgba(246, 246, 105, 0.55)',
      boxShadow: 'inset 0 0 0 3px rgba(246, 246, 105, 0.9)',
    };
  }

  for (const sq of legalMoves) {
    const hasPiece = chess.get(sq);
    if (hasPiece) {
      customSquareStyles[sq] = {
        background: 'radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(0,0,0,0.25) 55%)',
        borderRadius: '50%',
      };
    } else {
      customSquareStyles[sq] = {
        background: 'radial-gradient(circle, rgba(0,0,0,0.28) 28%, transparent 28%)',
        borderRadius: '50%',
      };
    }
  }

  if (lastMove) {
    const style = { backgroundColor: 'rgba(205, 210, 106, 0.4)' };
    customSquareStyles[lastMove.from] = { ...customSquareStyles[lastMove.from], ...style };
    customSquareStyles[lastMove.to] = { ...customSquareStyles[lastMove.to], ...style };
  }

  if (gameState.isCheck) {
    chess.board().forEach((row, ri) => {
      row.forEach((piece, ci) => {
        if (piece?.type === 'k' && piece.color === gameState.turn) {
          const sq = `${String.fromCharCode(97 + ci)}${8 - ri}`;
          customSquareStyles[sq] = {
            background: 'radial-gradient(circle, rgba(255,0,0,0.55) 50%, rgba(255,0,0,0.25) 50%)',
            boxShadow: 'inset 0 0 0 3px rgba(255,0,0,0.9)',
          };
        }
      });
    });
  }

  if (hint) {
    customSquareStyles[hint.from] = {
      ...customSquareStyles[hint.from],
      backgroundColor: 'rgba(107, 205, 210, 0.55)',
      boxShadow: 'inset 0 0 0 3px rgba(107, 205, 210, 0.9)',
    };
    customSquareStyles[hint.to] = {
      ...customSquareStyles[hint.to],
      backgroundColor: 'rgba(107, 205, 210, 0.3)',
      boxShadow: 'inset 0 0 0 2px rgba(107, 205, 210, 0.6)',
    };
  }

  const statusText = gameState.isCheckmate ? '🏁 Checkmate!' :
    gameState.isStalemate ? '🤝 Stalemate!' :
    gameState.isDraw ? '🤝 Draw!' :
    gameState.isCheck ? '⚡ Check!' :
    isThinking ? '🤔 Thinking...' :
    gameState.turn === 'w' ? '⚪ Your turn' : '⚫ AI turn';

  const hasAlert = !!illegalMoveInfo || !!hint;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">♔</span>
          <span className="text-white font-bold text-base hidden sm:block">Chess Academy</span>
          {beginnerMode && (
            <span className="bg-green-500/20 border border-green-500/40 text-green-400 text-xs px-2 py-0.5 rounded-full">
              Beginner
            </span>
          )}
        </div>

        {/* Status pill in header on mobile */}
        <div className="lg:hidden">
          <span className={`text-sm font-semibold ${
            gameState.isCheckmate || gameState.isCheck ? 'text-red-400' :
            isThinking ? 'text-amber-400' : 'text-slate-300'
          }`}>
            {statusText}
          </span>
        </div>

        <button
          onClick={onBackToMenu}
          className="text-slate-500 hover:text-white text-sm transition-colors px-2 py-1"
        >
          ← Menu
        </button>
      </header>

      {/* Main layout: stacks vertically on mobile, side-by-side on desktop */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

        {/* ── Board column ── */}
        <div className="flex flex-col items-center justify-start lg:justify-center px-3 pt-3 pb-1 lg:p-6 lg:flex-1 shrink-0">
          {/* Black player label */}
          <div className="flex items-center gap-2 self-stretch mb-1.5 ml-1">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-800 border-2 border-slate-400" />
            <span className="text-slate-400 text-sm">Black (AI)</span>
            {isThinking && (
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="text-slate-500 text-xs"
              >
                thinking...
              </motion.span>
            )}
          </div>

          {/* Board — square, fills available width up to a max */}
          <div className="w-full" style={{ maxWidth: 'min(96vw, 540px, 70vh)' }}>
            <Chessboard
              position={gameState.fen}
              onSquareClick={handleSquareClick}
              onPieceDrop={(src, tgt) => onPieceDrop(src as Square, tgt as Square)}
              customSquareStyles={customSquareStyles}
              boardOrientation="white"
              customBoardStyle={{
                borderRadius: '6px',
                boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
              }}
              customLightSquareStyle={{ backgroundColor: '#F0D9B5' }}
              customDarkSquareStyle={{ backgroundColor: '#B58863' }}
              arePiecesDraggable={!isThinking && !gameState.isCheckmate && !gameState.isStalemate}
            />
          </div>

          {/* White player label */}
          <div className="flex items-center gap-2 self-stretch mt-1.5 ml-1">
            <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-300" />
            <span className="text-slate-300 text-sm">White (You)</span>
          </div>

          {/* Quick action bar — always visible, touch-friendly */}
          <div className="flex gap-2 mt-3 w-full" style={{ maxWidth: 'min(96vw, 540px)' }}>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={undoMove}
              disabled={gameState.moveHistory.length === 0 || isThinking}
              className="flex-1 flex items-center justify-center gap-1.5 bg-slate-700 hover:bg-slate-600 active:bg-slate-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-3 rounded-xl transition-colors"
            >
              ↩ Undo
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => { getHint(); setMobileTab('coach'); }}
              disabled={isThinking || gameState.isCheckmate}
              className="flex-1 flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-500 active:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-3 rounded-xl transition-colors"
            >
              💡 Hint
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={restartGame}
              className="flex-1 flex items-center justify-center gap-1.5 bg-slate-700 hover:bg-slate-600 active:bg-slate-500 text-white text-sm font-medium py-3 rounded-xl transition-colors"
            >
              ↺ New
            </motion.button>
          </div>
        </div>

        {/* ── Side panel: desktop sidebar / mobile bottom panel ── */}

        {/* DESKTOP sidebar */}
        <aside className="hidden lg:flex flex-col w-80 xl:w-96 border-l border-slate-800 p-4 overflow-y-auto gap-4">
          <DesktopPanel
            gameState={gameState}
            selectedPieceInfo={selectedPieceInfo}
            illegalMoveInfo={illegalMoveInfo}
            hint={hint}
            lastMoveExplanation={lastMoveExplanation}
            isThinking={isThinking}
            showLegalMoves={showLegalMoves}
            beginnerMode={beginnerMode}
            onUndo={undoMove}
            onRestart={restartGame}
            onHint={getHint}
            onBackToMenu={onBackToMenu}
            onToggleLegalMoves={setShowLegalMoves}
            onToggleBeginnerMode={setBeginnerMode}
            onClearIllegalMove={() => setIllegalMoveInfo(null)}
            onClearHint={() => setHint(null)}
            onClosePieceCard={() => setSelectedPieceInfo(null)}
          />
        </aside>

        {/* MOBILE bottom panel */}
        <div className="lg:hidden flex flex-col border-t border-slate-800 shrink-0">
          {/* Tab bar */}
          <div className="flex border-b border-slate-800">
            {([
              { id: 'coach', label: 'Coach', icon: '🎓' },
              { id: 'history', label: 'History', icon: '📜' },
              { id: 'settings', label: 'Settings', icon: '⚙️' },
            ] as { id: MobileTab; label: string; icon: string }[]).map(tab => (
              <button
                key={tab.id}
                onClick={() => setMobileTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors relative ${
                  mobileTab === tab.id
                    ? 'text-white'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.id === 'coach' && hasAlert && mobileTab !== 'coach' && (
                  <span className="absolute top-2 right-4 w-2 h-2 bg-red-400 rounded-full" />
                )}
                {mobileTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-400 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="overflow-y-auto" style={{ maxHeight: '40vh' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="p-3 space-y-3"
              >
                {mobileTab === 'coach' && (
                  <MobileCoachTab
                    gameState={gameState}
                    selectedPieceInfo={selectedPieceInfo}
                    illegalMoveInfo={illegalMoveInfo}
                    hint={hint}
                    lastMoveExplanation={lastMoveExplanation}
                    beginnerMode={beginnerMode}
                    isThinking={isThinking}
                    onClearIllegalMove={() => setIllegalMoveInfo(null)}
                    onClearHint={() => setHint(null)}
                    onClosePieceCard={() => setSelectedPieceInfo(null)}
                  />
                )}
                {mobileTab === 'history' && (
                  <div className="space-y-3">
                    <CapturedPieces captured={gameState.capturedPieces} />
                    <MoveHistory moves={gameState.moveHistory} />
                  </div>
                )}
                {mobileTab === 'settings' && (
                  <MobileSettingsTab
                    showLegalMoves={showLegalMoves}
                    beginnerMode={beginnerMode}
                    onToggleLegalMoves={setShowLegalMoves}
                    onToggleBeginnerMode={setBeginnerMode}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

interface DesktopPanelProps {
  gameState: any;
  selectedPieceInfo: { type: PieceType; color: 'w' | 'b' } | null;
  illegalMoveInfo: any;
  hint: any;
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

function DesktopPanel({
  gameState, selectedPieceInfo, illegalMoveInfo, hint, lastMoveExplanation,
  isThinking, showLegalMoves, beginnerMode,
  onUndo, onRestart, onHint, onBackToMenu,
  onToggleLegalMoves, onToggleBeginnerMode,
  onClearIllegalMove, onClearHint, onClosePieceCard,
}: DesktopPanelProps) {
  return (
    <>
      {/* Status */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 shrink-0">
        <div className="flex items-center justify-between">
          <span className={`text-base font-bold ${
            gameState.isCheck || gameState.isCheckmate ? 'text-red-400' : 'text-white'
          }`}>
            {gameState.isCheckmate ? '🏁 Checkmate!' :
             gameState.isStalemate ? '🤝 Stalemate!' :
             gameState.isDraw ? '🤝 Draw!' :
             gameState.isCheck ? '⚡ Check!' :
             isThinking ? '🤔 AI thinking...' :
             gameState.turn === 'w' ? '⚪ White to move' : '⚫ Black to move'}
          </span>
          {gameState.isCheck && !gameState.isCheckmate && (
            <span className="bg-red-500/20 border border-red-500/40 text-red-400 text-xs px-2 py-0.5 rounded-full">CHECK</span>
          )}
        </div>
        {gameState.isCheckmate && (
          <p className="text-slate-400 text-sm mt-1">
            {gameState.turn === 'w' ? 'Black' : 'White'} wins! The game is over.
          </p>
        )}
      </div>

      <IllegalMoveAlert info={illegalMoveInfo} onClose={onClearIllegalMove} />

      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-amber-900/30 border border-amber-500/40 rounded-xl p-4 shrink-0"
          >
            <div className="flex justify-between mb-1">
              <span className="text-amber-400 font-semibold text-sm">💡 Hint</span>
              <button onClick={onClearHint} className="text-slate-500 hover:text-white text-sm">✕</button>
            </div>
            <p className="text-amber-100 font-mono text-sm mb-1">Try: {hint.san}</p>
            <p className="text-slate-300 text-xs leading-relaxed">{hint.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedPieceInfo && beginnerMode && (
        <PieceInfoCard pieceType={selectedPieceInfo.type} pieceColor={selectedPieceInfo.color} onClose={onClosePieceCard} />
      )}

      {lastMoveExplanation && (
        <div className="shrink-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-1">Last Move</p>
          <MoveExplanationPanel explanation={lastMoveExplanation} />
        </div>
      )}

      <CapturedPieces captured={gameState.capturedPieces} />
      <MoveHistory moves={gameState.moveHistory} />
      <GameControls
        onUndo={onUndo} onRestart={onRestart} onHint={onHint} onBackToMenu={onBackToMenu}
        showLegalMoves={showLegalMoves} onToggleLegalMoves={onToggleLegalMoves}
        beginnerMode={beginnerMode} onToggleBeginnerMode={onToggleBeginnerMode}
        isThinking={isThinking} canUndo={gameState.moveHistory.length > 0}
      />
    </>
  );
}

interface MobileCoachProps {
  gameState: any;
  selectedPieceInfo: { type: PieceType; color: 'w' | 'b' } | null;
  illegalMoveInfo: any;
  hint: any;
  lastMoveExplanation: string;
  beginnerMode: boolean;
  isThinking: boolean;
  onClearIllegalMove: () => void;
  onClearHint: () => void;
  onClosePieceCard: () => void;
}

function MobileCoachTab({
  gameState, selectedPieceInfo, illegalMoveInfo, hint, lastMoveExplanation,
  beginnerMode, isThinking, onClearIllegalMove, onClearHint, onClosePieceCard,
}: MobileCoachProps) {
  return (
    <>
      {/* Game-over banner */}
      {(gameState.isCheckmate || gameState.isStalemate || gameState.isDraw) && (
        <div className="bg-slate-700 border border-slate-600 rounded-xl p-3 text-center">
          <p className="text-white font-bold text-base">
            {gameState.isCheckmate
              ? `🏁 Checkmate — ${gameState.turn === 'w' ? 'Black' : 'White'} wins!`
              : gameState.isStalemate ? '🤝 Stalemate — it\'s a draw!'
              : '🤝 Draw!'}
          </p>
        </div>
      )}

      <IllegalMoveAlert info={illegalMoveInfo} onClose={onClearIllegalMove} />

      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-amber-900/30 border border-amber-500/40 rounded-xl p-3"
          >
            <div className="flex justify-between mb-1">
              <span className="text-amber-400 font-semibold text-sm">💡 Hint</span>
              <button onClick={onClearHint} className="text-slate-500 hover:text-white">✕</button>
            </div>
            <p className="text-amber-100 font-mono text-sm mb-1">Try: {hint.san}</p>
            <p className="text-slate-300 text-xs leading-relaxed">{hint.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedPieceInfo && beginnerMode && (
        <PieceInfoCard pieceType={selectedPieceInfo.type} pieceColor={selectedPieceInfo.color} onClose={onClosePieceCard} />
      )}

      {lastMoveExplanation && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 px-1">Last Move</p>
          <MoveExplanationPanel explanation={lastMoveExplanation} />
        </div>
      )}

      {!illegalMoveInfo && !hint && !selectedPieceInfo && !lastMoveExplanation && (
        <div className="text-center py-4">
          <p className="text-slate-600 text-sm">
            {beginnerMode
              ? 'Tap a piece to see how it moves and get coaching tips.'
              : 'Enable Beginner Mode in Settings for coaching tips.'}
          </p>
        </div>
      )}
    </>
  );
}

function MobileSettingsTab({
  showLegalMoves,
  beginnerMode,
  onToggleLegalMoves,
  onToggleBeginnerMode,
}: {
  showLegalMoves: boolean;
  beginnerMode: boolean;
  onToggleLegalMoves: (v: boolean) => void;
  onToggleBeginnerMode: (v: boolean) => void;
}) {
  return (
    <div className="space-y-2">
      <Toggle
        label="Show Legal Moves"
        description="Highlight valid squares when a piece is selected"
        value={showLegalMoves}
        onChange={onToggleLegalMoves}
        color="blue"
      />
      <Toggle
        label="Beginner Mode"
        description="Show piece info cards and move explanations"
        value={beginnerMode}
        onChange={onToggleBeginnerMode}
        color="green"
      />
    </div>
  );
}

function Toggle({
  label, description, value, onChange, color,
}: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
  color: 'blue' | 'green';
}) {
  const onColor = color === 'blue' ? 'bg-blue-500' : 'bg-green-500';
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between bg-slate-800 border border-slate-700 rounded-xl p-3.5 text-left"
    >
      <div>
        <p className="text-slate-200 text-sm font-medium">{label}</p>
        <p className="text-slate-500 text-xs mt-0.5">{description}</p>
      </div>
      <div className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ml-3 ${value ? onColor : 'bg-slate-600'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-6' : 'translate-x-1'}`} />
      </div>
    </button>
  );
}
