'use client';

/**
 * page.js
 *
 * The main (and only) page of the TicTacToe app.
 *
 * WHY 'use client'?
 * Next.js App Router components are server components by default — they can't
 * use React hooks like useState or useEffect. Adding 'use client' at the top
 * tells Next.js to render this component in the browser where hooks work.
 *
 * This file's job is purely composition:
 * - It gets all game state and handlers from the useGameLogic hook
 * - It passes the right props to each component
 * - It contains no game logic itself
 */

import useGameLogic from '@/app/hooks/useGameLogic';
import Board from '@/app/components/Board';
import ScoreBoard from '@/app/components/ScoreBoard';
import StatusMessage from '@/app/components/StatusMessage';
import NewGameButton from '@/app/components/NewGameButton';

export default function Home() {
  // Get all game state and actions from the custom hook
  const {
    board,
    currentPlayer,
    gameStatus,
    winningLine,
    score,
    handleCellClick,
    handleNewGame,
  } = useGameLogic();

  // True when it's the human's turn
  const isPlayerTurn = currentPlayer === 'X';

  // The board should be non-interactive while the game is over or the CPU is thinking
  const isBoardDisabled = gameStatus !== 'playing' || !isPlayerTurn;

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-6 w-full max-w-sm">

        {/* Game title */}
        <h1 className="text-3xl font-bold tracking-tight text-content">
          Tic Tac Toe
        </h1>

        {/* Running score: You / CPU / Draws */}
        <ScoreBoard score={score} />

        {/* Current turn, winner, or draw message */}
        <StatusMessage gameStatus={gameStatus} isPlayerTurn={isPlayerTurn} />

        {/* The 3×3 game board */}
        <Board
          board={board}
          onCellClick={handleCellClick}
          winningLine={winningLine}
          disabled={isBoardDisabled}
        />

        {/* Reset the board (score is preserved) */}
        <NewGameButton onClick={handleNewGame} />

      </div>
    </main>
  );
}
