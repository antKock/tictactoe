/**
 * cpuPlayer.js
 *
 * CPU opponent logic for TicTacToe.
 *
 * Contains a single pure function `getCpuMove` that decides where the CPU (O) should play.
 * It uses a basic three-step strategy:
 *   1. Win  — if the CPU can win this turn, take that cell
 *   2. Block — if the human can win next turn, block that cell
 *   3. Random — otherwise, pick a random empty cell
 *
 * Because this is a pure function (no side effects, no React), it's easy to
 * read, test, and later swap for a smarter algorithm (e.g. minimax).
 */

import { WINNING_LINES } from './gameHelpers';

/**
 * Finds a cell index where `player` could complete a winning line on the next move.
 * Returns the index of the empty cell in that line, or -1 if none found.
 *
 * Exported so it can be tested independently.
 *
 * @param {Array<string|null>} board - Current board state
 * @param {'X' | 'O'} player - The player to check for ('X' to block, 'O' to win)
 * @returns {number} Cell index to play, or -1 if no such move exists
 */
export function findWinningMove(board, player) {
  for (const [a, b, c] of WINNING_LINES) {
    const line = [board[a], board[b], board[c]];
    const indices = [a, b, c];

    // Count how many cells in this line belong to `player`
    const playerCount = line.filter((v) => v === player).length;
    // Find the one empty cell in this line
    const emptyIndex = indices.find((i) => board[i] === null);

    // If two cells are the player's and one is empty, this is the move
    if (playerCount === 2 && emptyIndex !== undefined) {
      return emptyIndex;
    }
  }
  return -1;
}

/**
 * Decides the best move for the CPU (O) using a basic strategy.
 *
 * Strategy (in priority order):
 *   1. Win  — take a cell that gives O a winning line
 *   2. Block — take a cell that would give X a winning line
 *   3. Random — pick any remaining empty cell at random
 *
 * @param {Array<string|null>} board - Current board state (array of 9, each 'X'/'O'/null)
 * @returns {number} The index (0–8) of the cell the CPU will play
 */
export function getCpuMove(board) {
  // Step 1: Can the CPU win right now?
  const winMove = findWinningMove(board, 'O');
  if (winMove !== -1) return winMove;

  // Step 2: Does the human have a winning move that needs to be blocked?
  const blockMove = findWinningMove(board, 'X');
  if (blockMove !== -1) return blockMove;

  // Step 3: No strategic move — pick a random empty cell
  const emptyCells = board
    .map((value, index) => (value === null ? index : null))
    .filter((index) => index !== null);

  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}
