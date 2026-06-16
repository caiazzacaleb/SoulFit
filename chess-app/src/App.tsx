import React, { useState } from 'react';
import { GameMode } from './types/chess';
import GameModeSelector from './components/GameModeSelector';
import ChessGame from './components/ChessGame';
import TutorialMode from './components/TutorialMode';
import LearnPiecesMode from './components/LearnPiecesMode';

export default function App() {
  const [gameMode, setGameMode] = useState<GameMode>('menu');

  if (gameMode === 'menu') {
    return <GameModeSelector onSelectMode={setGameMode} />;
  }

  if (gameMode === 'tutorial') {
    return <TutorialMode onBack={() => setGameMode('menu')} />;
  }

  if (gameMode === 'learn') {
    return <LearnPiecesMode onBack={() => setGameMode('menu')} />;
  }

  return (
    <ChessGame
      mode={gameMode}
      onBackToMenu={() => setGameMode('menu')}
    />
  );
}
