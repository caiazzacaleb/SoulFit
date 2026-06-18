import { useState, useCallback, useRef } from 'react';
import { Chess, Square } from 'chess.js';
import { GameState, MoveRecord, CapturedPieces, HintInfo, IllegalMoveInfo } from '../types/chess';
import { explainMove, explainIllegalMove } from '../utils/moveExplanations';
import { getBestMove, getHintMove } from '../utils/chessEngine';

const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function getInitialState(): GameState {
  return {
    fen: INITIAL_FEN,
    pgn: '',
    isCheck: false,
    isCheckmate: false,
    isStalemate: false,
    isDraw: false,
    turn: 'w',
    moveHistory: [],
    capturedPieces: { w: [], b: [] },
  };
}

export function useChessGame(playAsWhite: boolean = true, vsAI: boolean = true, beginnerMode: boolean = true) {
  const chessRef = useRef(new Chess());
  const [gameState, setGameState] = useState<GameState>(getInitialState());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalMoves, setLegalMoves] = useState<Square[]>([]);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [illegalMoveInfo, setIllegalMoveInfo] = useState<IllegalMoveInfo | null>(null);
  const [hint, setHint] = useState<HintInfo | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [showLegalMoves, setShowLegalMoves] = useState(true);
  const [lastMoveExplanation, setLastMoveExplanation] = useState<string>('');

  const updateGameState = useCallback(() => {
    const chess = chessRef.current;
    const history = chess.history({ verbose: true });
    const moveHistory: MoveRecord[] = [];
    const tempChess = new Chess();

    for (let i = 0; i < history.length; i++) {
      const m = history[i];
      tempChess.move(m.san);
      const explanation = explainMove(m, tempChess, Math.floor(i / 2) + 1);
      moveHistory.push({
        san: m.san,
        from: m.from,
        to: m.to,
        piece: m.piece,
        captured: m.captured,
        promotion: m.promotion,
        explanation: explanation.explanation,
        quality: explanation.quality,
        moveNumber: Math.floor(i / 2) + 1,
        color: m.color,
      });
    }

    const capturedPieces: CapturedPieces = { w: [], b: [] };
    for (const m of history) {
      if (m.captured) {
        if (m.color === 'w') capturedPieces.w.push(m.captured);
        else capturedPieces.b.push(m.captured);
      }
    }

    setGameState({
      fen: chess.fen(),
      pgn: chess.pgn(),
      isCheck: chess.inCheck(),
      isCheckmate: chess.isCheckmate(),
      isStalemate: chess.isStalemate(),
      isDraw: chess.isDraw(),
      turn: chess.turn(),
      moveHistory,
      capturedPieces,
    });
  }, []);

  const makeAIMove = useCallback(async () => {
    const chess = chessRef.current;
    if (chess.isGameOver()) return;

    setIsThinking(true);
    await new Promise(r => setTimeout(r, 400 + Math.random() * 600));

    const move = getBestMove(chess, 2);
    if (move) {
      const result = chess.move(move);
      if (result) {
        const exp = explainMove(result, chess, chess.history().length);
        setLastMoveExplanation(exp.explanation);
        setLastMove({ from: result.from as Square, to: result.to as Square });
      }
    }
    setIsThinking(false);
    updateGameState();
  }, [updateGameState]);

  const onSquareClick = useCallback((square: Square) => {
    const chess = chessRef.current;
    if (chess.isGameOver()) return;

    const playerColor = playAsWhite ? 'w' : 'b';
    if (vsAI && chess.turn() !== playerColor) return;

    setIllegalMoveInfo(null);
    setHint(null);

    const piece = chess.get(square);

    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalMoves([]);
        return;
      }

      if (piece && piece.color === chess.turn()) {
        setSelectedSquare(square);
        const moves = chess.moves({ square, verbose: true });
        setLegalMoves(moves.map(m => m.to as Square));
        return;
      }

      // Attempt move
      try {
        const movePiece = chess.get(selectedSquare);
        const moveObj: { from: string; to: string; promotion?: string } = {
          from: selectedSquare,
          to: square,
        };

        // Auto-promote to queen
        const rankNum = parseInt(square[1]);
        if (movePiece?.type === 'p' && (rankNum === 8 || rankNum === 1)) {
          moveObj.promotion = 'q';
        }

        const result = chess.move(moveObj);
        if (result) {
          const exp = explainMove(result, chess, chess.history().length);
          setLastMoveExplanation(exp.explanation);
          setLastMove({ from: selectedSquare, to: square });
          setSelectedSquare(null);
          setLegalMoves([]);
          updateGameState();

          if (vsAI && !chess.isGameOver()) {
            setTimeout(() => makeAIMove(), 100);
          }
        }
      } catch {
        const movePiece = chess.get(selectedSquare);
        if (movePiece && beginnerMode) {
          const reason = explainIllegalMove(selectedSquare, square, movePiece.type);
          setIllegalMoveInfo({
            from: selectedSquare,
            to: square,
            piece: movePiece.type,
            reason,
          });
        }
        setSelectedSquare(null);
        setLegalMoves([]);
      }
    } else {
      if (piece && piece.color === chess.turn()) {
        setSelectedSquare(square);
        if (showLegalMoves) {
          const moves = chess.moves({ square, verbose: true });
          setLegalMoves(moves.map(m => m.to as Square));
        }
      }
    }
  }, [selectedSquare, showLegalMoves, playAsWhite, vsAI, beginnerMode, updateGameState, makeAIMove]);

  const onPieceDrop = useCallback((sourceSquare: Square, targetSquare: Square): boolean => {
    const chess = chessRef.current;
    if (chess.isGameOver()) return false;

    const playerColor = playAsWhite ? 'w' : 'b';
    if (vsAI && chess.turn() !== playerColor) return false;

    setIllegalMoveInfo(null);
    setHint(null);

    const piece = chess.get(sourceSquare);
    const moveObj: { from: string; to: string; promotion?: string } = {
      from: sourceSquare,
      to: targetSquare,
    };

    const rankNum = parseInt(targetSquare[1]);
    if (piece?.type === 'p' && (rankNum === 8 || rankNum === 1)) {
      moveObj.promotion = 'q';
    }

    try {
      const result = chess.move(moveObj);
      if (result) {
        const exp = explainMove(result, chess, chess.history().length);
        setLastMoveExplanation(exp.explanation);
        setLastMove({ from: sourceSquare, to: targetSquare });
        setSelectedSquare(null);
        setLegalMoves([]);
        updateGameState();

        if (vsAI && !chess.isGameOver()) {
          setTimeout(() => makeAIMove(), 100);
        }
        return true;
      }
    } catch {
      if (piece && beginnerMode) {
        const reason = explainIllegalMove(sourceSquare, targetSquare, piece.type);
        setIllegalMoveInfo({
          from: sourceSquare,
          to: targetSquare,
          piece: piece.type,
          reason,
        });
      }
    }
    return false;
  }, [playAsWhite, vsAI, beginnerMode, updateGameState, makeAIMove]);

  const undoMove = useCallback(() => {
    const chess = chessRef.current;
    chess.undo();
    if (vsAI) chess.undo();
    setSelectedSquare(null);
    setLegalMoves([]);
    setLastMove(null);
    setIllegalMoveInfo(null);
    setHint(null);
    setLastMoveExplanation('');
    updateGameState();
  }, [vsAI, updateGameState]);

  const restartGame = useCallback(() => {
    chessRef.current = new Chess();
    setSelectedSquare(null);
    setLegalMoves([]);
    setLastMove(null);
    setIllegalMoveInfo(null);
    setHint(null);
    setLastMoveExplanation('');
    setGameState(getInitialState());
  }, []);

  const getHint = useCallback(() => {
    const chess = chessRef.current;
    const move = getHintMove(chess);
    if (move) {
      const exp = explainMove(move, chess, chess.history().length + 1);
      setHint({
        from: move.from as Square,
        to: move.to as Square,
        san: move.san,
        explanation: exp.explanation,
        quality: exp.quality as 'excellent' | 'good' | 'interesting',
      });
    }
  }, []);

  return {
    gameState,
    selectedSquare,
    legalMoves,
    lastMove,
    illegalMoveInfo,
    hint,
    isThinking,
    showLegalMoves,
    lastMoveExplanation,
    chess: chessRef.current,
    onSquareClick,
    onPieceDrop,
    undoMove,
    restartGame,
    getHint,
    setShowLegalMoves,
    setIllegalMoveInfo,
    setHint,
  };
}
