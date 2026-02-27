/**
 * useGameLogic.js
 *
 * Custom React hook that manages ALL game state and logic for TicTacToe.
 *
 * WHY A CUSTOM HOOK?
 * Putting all state and logic here keeps the components "dumb" (purely visual).
 * Components just receive values and callbacks as props — they don't need to know
 * how the game works. This separation makes the code easier to read and maintain.
 *
 * STATE MANAGED HERE:
 * - board         The 9 cells of the board (array of 'X', 'O', or null)
 * - currentPlayer Whose turn it is: 'X' (human) or 'O' (CPU)
 * - gameStatus    'playing' | 'won' | 'lost' | 'draw'
 * - winningLine   The 3 indices of the winning cells, or null
 * - score         Running tally { wins, cpuWins, draws } for the session
 *
 * RETURNED TO THE COMPONENT:
 * { board, currentPlayer, gameStatus, winningLine, score, handleCellClick, handleNewGame }
 */

import { useState, useEffect, useRef } from 'react';
import { checkWinner, getWinningLine, isDraw } from '@/app/utils/gameHelpers';
import { getCpuMove } from '@/app/utils/cpuPlayer';

// How long (in ms) the CPU waits before making its move — feels more natural than instant
const CPU_DELAY_MS = 400;

// The initial board state: 9 empty cells
const EMPTY_BOARD = Array(9).fill(null);

export default function useGameLogic() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState('X'); // Human always goes first
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'won' | 'lost' | 'draw'
  const [winningLine, setWinningLine] = useState(null);
  const [score, setScore] = useState({ wins: 0, cpuWins: 0, draws: 0 });

  /**
   * boardRef always holds the latest board value.
   *
   * WHY A REF?
   * The CPU move runs inside a setTimeout — a delayed callback. By the time
   * the callback fires, the `board` variable it captured when the effect was
   * set up could be stale. Using a ref (which is mutated in place, not replaced)
   * guarantees the callback always sees the current board, with no need to add
   * `board` to the useEffect dependency array.
   */
  const boardRef = useRef(board);
  boardRef.current = board; // Keep in sync on every render — no useEffect needed

  /**
   * handleCellClick — called when the human clicks a cell.
   *
   * Guards prevent invalid moves:
   * - Only allowed when it's the human's turn ('X')
   * - Only allowed while the game is still 'playing'
   * - Only allowed on empty cells
   */
  function handleCellClick(index) {
    // Ignore clicks if it's not the human's turn or the game is over
    if (gameStatus !== 'playing' || currentPlayer !== 'X' || board[index] !== null) return;

    // Place the human's marker and evaluate the result
    const newBoard = [...board];
    newBoard[index] = 'X';
    applyMove(newBoard, 'X');
  }

  /**
   * applyMove — shared logic for placing a marker and checking the game result.
   * Used by both the human's click handler and the CPU's move.
   *
   * SAFE FROM STALE CLOSURES:
   * This function only calls state setter functions (setBoard, setScore, etc.).
   * React guarantees that state setters are stable — they never change between renders.
   * That means it's safe to call applyMove from inside a delayed timeout even if
   * the function reference was captured earlier, because the setters it calls will
   * always work correctly.
   *
   * @param {Array<string|null>} newBoard - The updated board after the move
   * @param {'X'|'O'} player - The player who just moved
   */
  function applyMove(newBoard, player) {
    const winner = checkWinner(newBoard);

    if (winner) {
      // Someone won — update the board, mark game over, highlight winning line
      setBoard(newBoard);
      setWinningLine(getWinningLine(newBoard));
      if (winner === 'X') {
        setGameStatus('won');
        setScore((prev) => ({ ...prev, wins: prev.wins + 1 }));
      } else {
        setGameStatus('lost');
        setScore((prev) => ({ ...prev, cpuWins: prev.cpuWins + 1 }));
      }
    } else if (isDraw(newBoard)) {
      // Board is full with no winner
      setBoard(newBoard);
      setGameStatus('draw');
      setScore((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      // Game continues — switch to the other player
      setBoard(newBoard);
      setCurrentPlayer(player === 'X' ? 'O' : 'X');
    }
  }

  /**
   * useEffect — watches for when it becomes the CPU's turn.
   *
   * WHY useEffect?
   * We can't trigger the CPU move directly inside handleCellClick because React
   * batches state updates — the board state wouldn't reflect the human's move yet.
   * Instead, we watch for currentPlayer becoming 'O' and schedule the CPU move
   * after a short delay, at which point the board state is guaranteed to be current.
   *
   * WHY THE CLEANUP (clearTimeout)?
   * Two important scenarios where we need to cancel a pending CPU timer:
   * 1. The user clicks "New Game" while the CPU is still thinking — currentPlayer
   *    resets to 'X', the dependency changes, React runs this cleanup, and the
   *    timer is cancelled before it can overwrite the freshly reset board.
   * 2. The component unmounts — prevents a stale callback from calling setState
   *    on an unmounted component.
   */
  useEffect(() => {
    if (currentPlayer !== 'O' || gameStatus !== 'playing') return;

    const timer = setTimeout(() => {
      // Use boardRef.current (not a closed-over `board`) to get the latest board state
      const cpuIndex = getCpuMove(boardRef.current);
      const newBoard = [...boardRef.current];
      newBoard[cpuIndex] = 'O';
      applyMove(newBoard, 'O');
    }, CPU_DELAY_MS);

    // Cancel the timer if the turn changes or the component unmounts
    return () => clearTimeout(timer);
  }, [currentPlayer, gameStatus]);

  /**
   * handleNewGame — resets the board for a fresh round.
   * The score is intentionally preserved between rounds.
   */
  function handleNewGame() {
    setBoard(EMPTY_BOARD);
    setCurrentPlayer('X');
    setGameStatus('playing');
    setWinningLine(null);
    // score stays as-is
  }

  return {
    board,
    currentPlayer,
    gameStatus,
    winningLine,
    score,
    handleCellClick,
    handleNewGame,
  };
}
