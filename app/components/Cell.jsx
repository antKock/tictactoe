/**
 * Cell.jsx
 *
 * Renders a single cell on the TicTacToe board.
 *
 * Each cell is a button that:
 * - Displays 'X', 'O', or nothing (when empty)
 * - Highlights in green when it's part of the winning line
 * - Is disabled once it has a value or the game is over
 * - Shows a hover effect only when it's clickable
 *
 * Props:
 * - value         {string|null}  'X', 'O', or null (empty)
 * - index         {number}       Cell position 0–8 (used as React key by parent)
 * - onClick       {function}     Called with the cell index when clicked
 * - isWinningCell {boolean}      True if this cell is part of the winning line
 * - disabled      {boolean}      True when the cell should not be clickable
 */
export default function Cell({ value, index, onClick, isWinningCell, disabled }) {
  // Determine the text color based on which player's marker is in this cell
  const markerColor = value === 'X' ? 'text-x' : value === 'O' ? 'text-o' : '';

  // Winning cells get a green background; otherwise use the standard cell color
  const bgColor = isWinningCell ? 'bg-win' : 'bg-cell';

  // Show hover effect only when the cell is empty and not disabled
  const hoverStyle = !disabled && !value ? 'hover:bg-cell-hover cursor-pointer' : '';

  // Filled or disabled cells get a not-allowed cursor
  const cursorStyle = disabled || value ? 'cursor-not-allowed' : '';

  return (
    <button
      onClick={() => onClick(index)}
      disabled={disabled || !!value}
      className={[
        'aspect-square w-full flex items-center justify-center',
        'text-4xl font-bold transition-colors duration-150',
        bgColor,
        markerColor,
        hoverStyle,
        cursorStyle,
      ].filter(Boolean).join(' ')}
      aria-label={value ? `Cell ${index}: ${value}` : `Cell ${index}: empty`}
    >
      {value}
    </button>
  );
}
