/**
 * Board.jsx
 *
 * Renders the 3×3 TicTacToe grid.
 *
 * This component is purely presentational — it receives the board state and
 * callbacks from the parent, and delegates each cell to the Cell component.
 *
 * HOW THE GRID LINES WORK:
 * Instead of adding a border to each cell (which creates double-width lines where
 * cells meet), the Board container uses bg-border as its background color and a
 * small gap between cells. The border color "shows through" the gaps, creating
 * clean, evenly-weighted grid lines with no doubling.
 *
 * The board array is indexed like this:
 *   0 | 1 | 2
 *   3 | 4 | 5
 *   6 | 7 | 8
 *
 * Props:
 * - board       {Array<string|null>}  Array of 9 values ('X', 'O', or null)
 * - onCellClick {function}            Called with the clicked cell's index
 * - winningLine {number[]|null}       Array of 3 winning cell indices, or null
 * - disabled    {boolean}             True when no moves should be accepted
 */

import Cell from './Cell';

export default function Board({ board, onCellClick, winningLine, disabled }) {
  return (
    <div className="grid grid-cols-3 gap-[2px] bg-border rounded-xl overflow-hidden w-full max-w-sm">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          index={index}
          onClick={onCellClick}
          // Highlight this cell if it's part of the winning line
          isWinningCell={winningLine ? winningLine.includes(index) : false}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
