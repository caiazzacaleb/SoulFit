import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onBack: () => void;
}

interface Lesson {
  id: string;
  title: string;
  icon: string;
  content: LessonPage[];
}

interface LessonPage {
  title: string;
  text: string;
  highlight?: string;
}

const LESSONS: Lesson[] = [
  {
    id: 'basics',
    title: 'Chess Basics',
    icon: '♟️',
    content: [
      {
        title: 'The Chess Board',
        text: 'Chess is played on an 8×8 board with 64 squares alternating between light and dark colors. Columns are called "files" (a–h) and rows are called "ranks" (1–8). Each square has a unique name like "e4" or "d7".',
      },
      {
        title: 'The Goal',
        text: "The goal is to deliver CHECKMATE — a position where the opponent's King is under attack and cannot escape. You don't actually capture the King; the game ends when checkmate is reached.",
      },
      {
        title: 'Who Goes First',
        text: 'White always moves first. Then players alternate turns. You can only move ONE piece per turn (except when castling).',
      },
    ],
  },
  {
    id: 'check',
    title: 'Check & Checkmate',
    icon: '⚡',
    content: [
      {
        title: 'What is Check?',
        text: "Your King is in CHECK when it is attacked by an opponent's piece. When in check, you MUST address it immediately. You cannot make any other move until your King is safe.",
        highlight: 'When your King is in check, you must: (1) Move the King, (2) Block the attack with another piece, or (3) Capture the attacking piece.',
      },
      {
        title: 'What is Checkmate?',
        text: 'CHECKMATE is when the King is in check AND there is no legal move to escape. The player whose King is checkmated loses the game. There are no more moves — the game is over!',
      },
      {
        title: 'What is Stalemate?',
        text: 'STALEMATE happens when a player has no legal moves but is NOT in check. The game ends in a draw. This is a common trap in endgames — even the strongest side can accidentally cause stalemate!',
      },
    ],
  },
  {
    id: 'castling',
    title: 'Castling',
    icon: '🏰',
    content: [
      {
        title: 'What is Castling?',
        text: "Castling is a special move involving the King and one Rook. The King slides 2 squares toward the Rook, and the Rook jumps to the other side. It's the only time two pieces move in one turn.",
        highlight: 'Castling serves two purposes: (1) moves your King to a safer position behind pawns, and (2) activates your Rook toward the center.',
      },
      {
        title: 'When Can You Castle?',
        text: 'You can castle IF: Neither the King nor the Rook has moved yet, there are no pieces between them, the King is not currently in check, the King does not pass through a square under attack, and the King does not land in check.',
      },
      {
        title: 'Kingside vs Queenside',
        text: 'KINGSIDE castling (O-O): King moves to g1, Rook from h1 to f1. This is more common because fewer pieces need to move first. QUEENSIDE castling (O-O-O): King moves to c1, Rook from a1 to d1. This is more aggressive but leaves the King slightly less protected.',
      },
    ],
  },
  {
    id: 'enpassant',
    title: 'En Passant',
    icon: '⚡',
    content: [
      {
        title: 'The Special Pawn Rule',
        text: "En passant (French for \"in passing\") is a special Pawn capture. If a Pawn advances TWO squares from its starting position and lands beside an opponent's Pawn, that opponent can capture it as if it had only moved ONE square.",
        highlight: "En passant can ONLY be played on the very next move after the opponent's Pawn advances two squares. If you wait, you lose the chance forever!",
      },
      {
        title: 'How to Execute It',
        text: "Your Pawn captures diagonally to the square the opponent's Pawn \"passed through.\" The opponent's Pawn is removed from the board even though your Pawn didn't land on its square.",
      },
    ],
  },
  {
    id: 'promotion',
    title: 'Pawn Promotion',
    icon: '👑',
    content: [
      {
        title: 'The Big Upgrade',
        text: 'When a Pawn reaches the opposite end of the board (8th rank for White, 1st rank for Black), it MUST be promoted — it transforms into any other piece: Queen, Rook, Bishop, or Knight.',
        highlight: "Almost always promote to a Queen — it's the most powerful piece. Only promote to a Knight if it creates an immediate checkmate (called \"underpromotion\").",
      },
      {
        title: 'Why It Matters',
        text: "Pawn promotion is one of chess's most exciting moments. Getting a Pawn to the other side can completely change the game, even in a losing position. Two Queens vs. one King is almost always a win!",
      },
    ],
  },
  {
    id: 'tactics',
    title: 'Basic Tactics',
    icon: '🎯',
    content: [
      {
        title: 'The Fork',
        text: 'A FORK is when one piece attacks two or more opponent pieces simultaneously. The opponent can only save one — you capture the other! Knights are excellent fork pieces because their unusual movement makes forks hard to see.',
        highlight: 'Famous fork: A Knight on e5 can simultaneously attack a Rook on c4 and a Bishop on g4 — the opponent can only save one!',
      },
      {
        title: 'The Pin',
        text: "A PIN is when an opponent's piece cannot move without exposing a more valuable piece behind it to attack. Absolute pins (pinning to the King) mean the piece literally cannot move. Relative pins can move, but it would be bad to do so.",
      },
      {
        title: 'The Skewer',
        text: 'A SKEWER is like a reverse pin — you attack a valuable piece, it moves, and the piece behind it gets captured. Example: a Bishop attacks the King; the King must move; then the Queen behind it is captured.',
      },
    ],
  },
  {
    id: 'opening',
    title: 'Opening Principles',
    icon: '🚀',
    content: [
      {
        title: 'Control the Center',
        text: 'The center squares (e4, e5, d4, d5) are the most important. Pieces placed in the center control more of the board. Start with 1.e4 or 1.d4 to claim center space.',
        highlight: 'A piece in the center controls more squares than one on the edge. A Queen in the center controls up to 27 squares!',
      },
      {
        title: 'Develop Your Pieces',
        text: 'DEVELOPMENT means moving your pieces from their starting squares to active positions. In the opening: develop Knights and Bishops first, castle early to protect your King, and avoid moving the same piece twice unless necessary.',
      },
      {
        title: "Don't Bring Your Queen Out Early",
        text: 'The Queen can be attacked by less valuable pieces, forcing it to retreat and wasting moves. Develop your Knights and Bishops first, then consider where your Queen belongs.',
      },
    ],
  },
];

export default function TutorialMode({ onBack }: Props) {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  if (activeLesson) {
    const page = activeLesson.content[currentPage];
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-6">
        <motion.div
          key={`${activeLesson.id}-${currentPage}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl w-full"
        >
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={() => { setActiveLesson(null); setCurrentPage(0); }}
              className="text-slate-500 hover:text-white transition-colors"
            >
              ← Lessons
            </button>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">{activeLesson.title}</span>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-5xl">{activeLesson.icon}</span>
              <div>
                <p className="text-slate-500 text-sm">{activeLesson.title}</p>
                <h2 className="text-2xl font-bold text-white">{page.title}</h2>
              </div>
            </div>

            <p className="text-slate-300 text-base leading-relaxed mb-6">{page.text}</p>

            {page.highlight && (
              <div className="bg-amber-500 bg-opacity-10 border border-amber-500 border-opacity-30 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">💡</span>
                  <p className="text-amber-200 text-sm leading-relaxed">{page.highlight}</p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-700">
              <button
                onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                disabled={currentPage === 0}
                className="text-slate-500 hover:text-white disabled:opacity-30 transition-colors px-4 py-2"
              >
                ← Previous
              </button>

              <div className="flex gap-2">
                {activeLesson.content.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${i === currentPage ? 'bg-blue-400' : 'bg-slate-600'}`}
                  />
                ))}
              </div>

              {currentPage < activeLesson.content.length - 1 ? (
                <button
                  onClick={() => setCurrentPage(p => p + 1)}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl transition-colors"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={() => { setActiveLesson(null); setCurrentPage(0); }}
                  className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl transition-colors"
                >
                  ✓ Done
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Interactive Lessons</h1>
        <p className="text-slate-400">Learn the rules, tactics, and strategy of chess</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl w-full">
        {LESSONS.map((lesson, i) => (
          <motion.button
            key={lesson.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { setActiveLesson(lesson); setCurrentPage(0); }}
            className="bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-2xl p-5 text-left transition-colors"
          >
            <span className="text-3xl block mb-3">{lesson.icon}</span>
            <h3 className="text-white font-semibold mb-1">{lesson.title}</h3>
            <p className="text-slate-500 text-sm">{lesson.content.length} pages</p>
          </motion.button>
        ))}
      </div>

      <button onClick={onBack} className="mt-8 text-slate-500 hover:text-white transition-colors">
        ← Back to Menu
      </button>
    </div>
  );
}
