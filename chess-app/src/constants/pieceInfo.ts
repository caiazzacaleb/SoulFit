import { PieceInfo, PieceType } from '../types/chess';

export const PIECE_INFO: Record<PieceType, PieceInfo> = {
  p: {
    name: 'Pawn',
    symbol: '♟',
    value: 1,
    emoji: '♟️',
    description: 'The foot soldier of chess. Pawns are humble but powerful — they can promote to any piece if they reach the other side!',
    movement: [
      'Moves 1 square forward',
      'Can move 2 squares forward from its starting position',
      'Captures 1 square diagonally forward',
    ],
    specialMoves: [
      'En Passant — special diagonal capture immediately after opponent advances a pawn two squares',
      'Promotion — when a pawn reaches the opposite end, it becomes any piece (usually a Queen)',
    ],
    strengths: [
      'Controls key central squares',
      'Cheap — safe to trade',
      'Can become any piece via promotion',
    ],
    weaknesses: [
      'Cannot move backward',
      'Slow to advance',
      'Vulnerable when isolated',
    ],
    tips: [
      'Control the center with your pawns early',
      'Keep your pawns connected (side by side)',
      'Advance pawns carefully — they cannot retreat',
    ],
  },
  r: {
    name: 'Rook',
    symbol: '♜',
    value: 5,
    emoji: '♜',
    description: 'The powerful tower. Rooks dominate open files and are essential in the endgame.',
    movement: [
      'Moves any number of squares horizontally',
      'Moves any number of squares vertically',
      'Cannot jump over pieces',
    ],
    specialMoves: [
      'Castling — the Rook and King can swap positions for king safety (only if neither has moved)',
    ],
    strengths: [
      'Extremely powerful on open files (no pawns blocking)',
      'Excellent in endgames',
      'Controls entire rows and columns',
    ],
    weaknesses: [
      'Weak in closed positions',
      'Needs open files to be effective',
      'Slow to develop from corners',
    ],
    tips: [
      'Connect your Rooks (put them side by side)',
      'Place Rooks on open files or files about to open',
      'Rooks belong on the 7th rank in endgames',
    ],
  },
  n: {
    name: 'Knight',
    symbol: '♞',
    value: 3,
    emoji: '♞',
    description: 'The trickster of chess. Knights move in an L-shape and are the ONLY piece that can jump over other pieces.',
    movement: [
      '2 squares in one direction, then 1 square perpendicular',
      'Always lands on the opposite color square',
      'Can jump over any pieces in its path',
    ],
    specialMoves: [],
    strengths: [
      'Only piece that can jump over others',
      'Excellent at forks (attacking two pieces at once)',
      'Strong in closed positions',
      'Hard to predict for beginners',
    ],
    weaknesses: [
      'Short range — needs many moves to cross the board',
      'Weaker at the edges ("A knight on the rim is dim")',
      'Loses value in open endgames',
    ],
    tips: [
      'Place knights toward the center',
      'Look for knight forks — attack the King and another piece simultaneously',
      'Knights are roughly equal to bishops but better in closed positions',
    ],
  },
  b: {
    name: 'Bishop',
    symbol: '♝',
    value: 3,
    emoji: '♝',
    description: 'The long-range diagonal attacker. Bishops control entire diagonals and work best in open positions.',
    movement: [
      'Moves any number of squares diagonally',
      'Always stays on squares of the same color',
      'Cannot jump over pieces',
    ],
    specialMoves: [],
    strengths: [
      'Long range — can control many squares from a distance',
      'Excellent in open positions',
      'Two bishops together are very powerful',
      'Can attack across the board quickly',
    ],
    weaknesses: [
      'Locked to one color — cannot attack squares of the other color',
      'Blocked by pawns on its diagonal',
      'Weaker in closed positions',
    ],
    tips: [
      'Place bishops on open diagonals with no blocking pawns',
      'The "bishop pair" (having both bishops) is a significant advantage',
      'Open up the position to maximize bishop effectiveness',
    ],
  },
  q: {
    name: 'Queen',
    symbol: '♛',
    value: 9,
    emoji: '♛',
    description: 'The most powerful piece on the board. The Queen combines the power of the Rook and Bishop.',
    movement: [
      'Moves any number of squares horizontally',
      'Moves any number of squares vertically',
      'Moves any number of squares diagonally',
      'Cannot jump over pieces',
    ],
    specialMoves: [],
    strengths: [
      'Most powerful piece in chess',
      'Controls up to 27 squares from the center',
      'Excellent for attacks and threats',
    ],
    weaknesses: [
      'Expensive to lose — worth 9 pawns',
      'Can be chased around by less valuable pieces (losing time)',
    ],
    tips: [
      "Don't bring your Queen out too early — it can be attacked and chased",
      'Use the Queen in combination with other pieces',
      'Avoid trading your Queen unless you gain significant material',
    ],
  },
  k: {
    name: 'King',
    symbol: '♚',
    value: Infinity,
    emoji: '♚',
    description: 'The most important piece. You must protect your King at all costs — if it is checkmated, the game is over.',
    movement: [
      'Moves exactly 1 square in any direction',
      'Horizontal, vertical, or diagonal',
      'Cannot move into a square attacked by the opponent',
    ],
    specialMoves: [
      "Castling — moves 2 squares toward a Rook, which jumps to the other side (king safety move). Only if: neither piece has moved, no pieces between them, king not in check, doesn't pass through check",
    ],
    strengths: [
      'Can never be captured — game ends first',
      'Powerful in the endgame when the position opens up',
    ],
    weaknesses: [
      'Must be kept safe, especially in the opening and middlegame',
      'Vulnerable to attacks when in the center',
    ],
    tips: [
      'Castle early to keep your King safe',
      'Keep pawns in front of your castled King',
      'Activate your King in the endgame — it becomes a fighting piece',
    ],
  },
};

export const PIECE_VALUES: Record<PieceType, number> = {
  p: 1, n: 3, b: 3, r: 5, q: 9, k: 0,
};
