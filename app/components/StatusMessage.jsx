/**
 * StatusMessage.jsx
 *
 * Displays a message describing the current game state to the player.
 *
 * Possible messages:
 * - "Your turn"        — it's the human's turn to play
 * - "CPU is thinking…" — the CPU is about to make its move (400ms delay)
 * - "You win!"         — the human won the round
 * - "CPU wins"         — the CPU won the round
 * - "It's a draw"      — the board is full with no winner
 *
 * Props:
 * - gameStatus   {string}  Current state: 'playing' | 'won' | 'lost' | 'draw'
 * - isPlayerTurn {boolean} True when it's the human's turn (currentPlayer === 'X')
 */
export default function StatusMessage({ gameStatus, isPlayerTurn }) {
  // Determine what message to show and how to style it
  let message = '';
  let colorClass = 'text-muted';

  if (gameStatus === 'playing') {
    if (isPlayerTurn) {
      message = 'Your turn';
      colorClass = 'text-content';
    } else {
      message = 'CPU is thinking…';
      colorClass = 'text-muted';
    }
  } else if (gameStatus === 'won') {
    message = 'You win!';
    colorClass = 'text-win';
  } else if (gameStatus === 'lost') {
    message = 'CPU wins';
    colorClass = 'text-o';
  } else if (gameStatus === 'draw') {
    message = "It's a draw";
    colorClass = 'text-muted';
  }

  return (
    <p className={`text-lg font-medium min-h-7 ${colorClass}`}>
      {message}
    </p>
  );
}
