/**
 * gameHelpers.js
 *
 * Pure utility functions for TicTacToe game logic.
 * "Pure" means these functions only look at their inputs and return a result —
 * they never read or change anything outside themselves (no React state, no side effects).
 *
 * These helpers are shared by both the game hook (useGameLogic) and the CPU player (cpuPlayer).
 */

/**
 * All 8 possible winning combinations on a 3×3 board.
 * Each inner array contains the three cell indices that form a line.
 * The board is indexed like this:
 *   0 | 1 | 2
 *   3 | 4 | 5
 *   6 | 7 | 8
 */
export const WINNING_LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6], // diagonal top-right to bottom-left
];

/**
 * Checks whether there is a winner on the current board.
 *
 * @param {Array<string|null>} board - Array of 9 values, each 'X', 'O', or null
 * @returns {'X' | 'O' | null} The winner ('X' or 'O'), or null if no winner yet
 */
export function checkWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    // If all three cells in a line have the same non-null value, that value is the winner
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

/**
 * Returns the three cell indices that form the winning line, or null if no winner.
 * Used to highlight the winning cells in the UI.
 *
 * @param {Array<string|null>} board - Array of 9 values, each 'X', 'O', or null
 * @returns {number[] | null} Array of 3 winning indices, or null
 */
export function getWinningLine(board) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

/**
 * Checks whether the game is a draw (all cells filled, no winner).
 *
 * @param {Array<string|null>} board - Array of 9 values, each 'X', 'O', or null
 * @returns {boolean} True if the board is full and there is no winner
 */
export function isDraw(board) {
  return board.every((cell) => cell !== null) && checkWinner(board) === null;
}
