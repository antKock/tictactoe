/**
 * NewGameButton.jsx
 *
 * A simple button that resets the board and starts a new round.
 * The score is preserved between rounds — only the board resets.
 *
 * Props:
 * - onClick {function} Called when the button is clicked (triggers board reset in useGameLogic)
 */
export default function NewGameButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        mt-2 px-8 py-3
        bg-accent text-white
        font-semibold rounded-full
        hover:opacity-90 active:scale-95
        transition-all duration-150
        cursor-pointer
      "
    >
      New Game
    </button>
  );
}
