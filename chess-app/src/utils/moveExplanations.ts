import { Chess, Move } from 'chess.js';
import { MoveExplanation } from '../types/chess';

const PIECE_NAMES: Record<string, string> = {
  p: 'Pawn', r: 'Rook', n: 'Knight', b: 'Bishop', q: 'Queen', k: 'King',
};

const SQUARE_NAMES: Record<string, string> = {
  e4: 'e4 (center)', e5: 'e5 (center)', d4: 'd4 (center)', d5: 'd5 (center)',
  e3: 'e3', e6: 'e6', d3: 'd3', d6: 'd6',
};

function isCenter(sq: string): boolean {
  return ['e4', 'e5', 'd4', 'd5'].includes(sq);
}

function isExtendedCenter(sq: string): boolean {
  const file = sq[0];
  const rank = parseInt(sq[1]);
  return ['c','d','e','f'].includes(file) && rank >= 3 && rank <= 6;
}

function getMoveQuality(move: Move, _chess: Chess): 'excellent' | 'good' | 'neutral' | 'risky' | 'blunder' {
  if (move.flags.includes('c')) {
    if (isCenter(move.to)) return 'excellent';
    return 'good';
  }
  if (move.piece === 'p' && isCenter(move.to)) return 'excellent';
  if (move.piece === 'n' && isExtendedCenter(move.to)) return 'excellent';
  if (move.piece === 'b' && isExtendedCenter(move.to)) return 'good';
  if (move.flags.includes('k') || move.flags.includes('q')) return 'excellent';
  if (move.piece === 'k' && !move.flags.includes('k') && !move.flags.includes('q')) return 'risky';
  return 'neutral';
}

export function explainMove(move: Move, chess: Chess, moveNumber: number): MoveExplanation {
  const pieceName = PIECE_NAMES[move.piece] || move.piece;
  const color = move.color === 'w' ? 'White' : 'Black';
  const quality = getMoveQuality(move, chess);

  let explanation = '';
  let tip: string | undefined;
  const concepts: string[] = [];

  // Checkmate
  if (chess.isCheckmate()) {
    explanation = `${color} delivers checkmate! The ${pieceName} on ${move.to} leaves the opponent's King with no escape. Brilliant!`;
    concepts.push('checkmate');
    return { move: move.san, explanation, quality: 'excellent', tip, concepts };
  }

  // Check
  if (chess.inCheck()) {
    explanation = `${color}'s ${pieceName} moves to ${move.to}, putting the opponent in check! The King must respond — it must move, block, or capture the attacking piece.`;
    tip = 'When in check, you MUST address it before doing anything else.';
    concepts.push('check');
    return { move: move.san, explanation, quality, tip, concepts };
  }

  // Castling
  if (move.flags.includes('k')) {
    explanation = `${color} castles kingside — the King slides two squares toward the h-Rook, which jumps to the other side. This is a safety move that tucks the King behind pawns and activates the Rook.`;
    tip = 'Castling is one of the best moves in the opening. Do it early!';
    concepts.push('castling', 'king safety');
    return { move: move.san, explanation, quality: 'excellent', tip, concepts };
  }
  if (move.flags.includes('q')) {
    explanation = `${color} castles queenside — the King slides two squares toward the a-Rook. This activates the Rook and keeps the King safer.`;
    tip = 'Queenside castling is often more aggressive than kingside.';
    concepts.push('castling', 'king safety');
    return { move: move.san, explanation, quality: 'excellent', tip, concepts };
  }

  // En passant
  if (move.flags.includes('e')) {
    explanation = `En passant! ${color}'s Pawn captures the opponent's Pawn that just advanced two squares. This special rule allows the capture as if the opponent's Pawn only moved one square.`;
    tip = 'En passant can only be played immediately after the opponent advances their Pawn two squares.';
    concepts.push('en passant');
    return { move: move.san, explanation, quality: 'good', tip, concepts };
  }

  // Promotion
  if (move.flags.includes('p') || move.flags.includes('cp')) {
    const promoted = move.promotion ? PIECE_NAMES[move.promotion] : 'Queen';
    explanation = `Pawn promotion! ${color}'s Pawn reaches the opposite end of the board and transforms into a ${promoted}. This is a huge moment in the game!`;
    tip = 'Almost always promote to a Queen unless a Knight promotion creates an immediate checkmate.';
    concepts.push('promotion');
    return { move: move.san, explanation, quality: 'excellent', tip, concepts };
  }

  // Capture
  if (move.captured) {
    const capturedName = PIECE_NAMES[move.captured] || move.captured;
    explanation = `${color}'s ${pieceName} captures the ${capturedName} on ${move.to}. `;
    if (move.captured === 'q') {
      explanation += 'Capturing the Queen is a massive material gain!';
      concepts.push('material gain', 'queen capture');
    } else if (move.captured === 'r') {
      explanation += 'Winning a Rook (worth 5 points) is a significant material advantage.';
      concepts.push('material gain');
    } else if (move.piece === 'p') {
      explanation += 'Pawns capture diagonally — this is the only way a Pawn can take a piece.';
      concepts.push('pawn capture');
    } else {
      explanation += 'Capturing opponent pieces gains material advantage.';
    }
    concepts.push('capture');
    return { move: move.san, explanation, quality: 'good', tip, concepts };
  }

  // Opening moves - move 1-10
  if (moveNumber <= 10) {
    if (move.piece === 'p' && isCenter(move.to)) {
      explanation = `Excellent opening move! ${color} advances the ${pieceName} to ${move.to}, claiming the center. Central pawns control key squares and open lines for Bishops and the Queen.`;
      tip = 'Control the center in the opening — it gives your pieces more space and influence.';
      concepts.push('center control', 'opening principles');
      return { move: move.san, explanation, quality: 'excellent', tip, concepts };
    }

    if (move.piece === 'n') {
      if (isExtendedCenter(move.to)) {
        explanation = `${color} develops the Knight to ${move.to}. Developing pieces toward the center is a core opening principle — Knights are most powerful near the middle of the board.`;
        tip = 'Develop Knights before Bishops — they need more moves to reach good squares.';
        concepts.push('development', 'knight centralization');
      } else {
        explanation = `${color} develops the Knight to ${move.to}. Remember: Knights are weakest on the edge squares ("a knight on the rim is dim").`;
        tip = 'Try to keep Knights on central squares like c3, d4, f3, e5 for maximum power.';
        concepts.push('development');
      }
      return { move: move.san, explanation, quality, tip, concepts };
    }

    if (move.piece === 'b') {
      explanation = `${color} develops the Bishop to ${move.to}. The Bishop now controls the ${move.to[0] < 'e' ? 'queenside' : 'kingside'} diagonal. Active Bishops are long-range weapons!`;
      tip = 'Bishops work best on open diagonals. Look ahead to make sure no pawns will block them.';
      concepts.push('development', 'bishop activity');
      return { move: move.san, explanation, quality, tip, concepts };
    }

    if (move.piece === 'q') {
      if (moveNumber <= 4) {
        explanation = `${color} brings out the Queen early on move ${moveNumber}. Caution — the Queen can be chased by less valuable pieces, wasting precious opening moves!`;
        tip = "Don't develop the Queen too early unless you see a clear reason. It's usually better to develop Knights and Bishops first.";
        concepts.push('opening principles', 'queen development');
        return { move: move.san, explanation, quality: 'risky', tip, concepts };
      }
      explanation = `${color}'s Queen moves to ${move.to}, looking for attacking chances.`;
      concepts.push('queen activity');
      return { move: move.san, explanation, quality, tip, concepts };
    }
  }

  // Middlegame / generic
  if (move.piece === 'r') {
    explanation = `${color}'s Rook moves to ${move.to}. Rooks are most powerful on open files (columns with no pawns). Look to connect your Rooks!`;
    concepts.push('rook activity');
  } else if (move.piece === 'p') {
    explanation = `${color} advances the Pawn to ${move.to}. Every pawn move is permanent — think carefully before advancing, since pawns cannot retreat.`;
    tip = 'Ask yourself: does this pawn advance help your position or create weaknesses?';
    concepts.push('pawn structure');
  } else if (move.piece === 'k') {
    explanation = `${color}'s King moves to ${move.to}. Moving the King in the middlegame can be risky — make sure it is well protected.`;
    tip = 'Keep your King safe! Exposed kings are a target for attacks.';
    concepts.push('king safety');
  } else {
    explanation = `${color}'s ${pieceName} moves to ${move.to}.`;
  }

  return { move: move.san, explanation, quality, tip, concepts };
}

export function explainIllegalMove(from: string, to: string, piece: string, _reason?: string): string {
  const pieceName = PIECE_NAMES[piece.toLowerCase()] || 'Piece';

  if (piece.toLowerCase() === 'p') {
    if (from[0] !== to[0]) {
      return `That move isn't legal because: Pawns only capture diagonally — they can only move straight forward. You'd need an enemy piece on ${to} to capture there.`;
    }
    return `That move isn't legal because: Pawns cannot move backward. They always advance toward the opponent's side of the board.`;
  }

  if (piece.toLowerCase() === 'b') {
    return `That move isn't legal because: Bishops move only diagonally and cannot pass through other pieces. ${from} to ${to} either isn't a diagonal or another piece is blocking the path.`;
  }

  if (piece.toLowerCase() === 'r') {
    return `That move isn't legal because: Rooks move only horizontally or vertically (not diagonally) and cannot jump over pieces. Check if the path is clear.`;
  }

  if (piece.toLowerCase() === 'n') {
    return `That move isn't legal because: Knights move in an L-shape (2 squares in one direction, 1 square sideways). ${to} isn't reachable from ${from} in an L-shape.`;
  }

  if (piece.toLowerCase() === 'k') {
    return `That move isn't legal because: The King cannot move into check — that square is attacked by an opponent piece, and stepping there would put your King in danger.`;
  }

  if (piece.toLowerCase() === 'q') {
    return `That move isn't legal because: The Queen can move horizontally, vertically, or diagonally, but cannot jump over pieces. The path from ${from} to ${to} may be blocked.`;
  }

  return `That move isn't legal. The ${pieceName} on ${from} cannot reach ${to} following the rules of chess.`;
}
