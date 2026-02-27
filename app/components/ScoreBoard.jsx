/**
 * ScoreBoard.jsx
 *
 * Displays the running score for the current session.
 * Shows three stats side-by-side: You (wins), CPU (cpuWins), Draws.
 *
 * Score resets when the page is refreshed — no persistence between sessions.
 *
 * Props:
 * - score {object} Score object with shape: { wins: number, cpuWins: number, draws: number }
 */
export default function ScoreBoard({ score }) {
  return (
    <div className="flex gap-3 w-full max-w-sm justify-center">
      <ScoreStat label="You" value={score.wins} highlight />
      <ScoreStat label="CPU" value={score.cpuWins} />
      <ScoreStat label="Draws" value={score.draws} />
    </div>
  );
}

/**
 * ScoreStat — a single score column (label + number).
 * Internal helper component, not exported.
 *
 * Props:
 * - label     {string}  Display label (e.g. 'You', 'CPU', 'Draws')
 * - value     {number}  The score count to display
 * - highlight {boolean} If true, uses the accent color for the number
 */
function ScoreStat({ label, value, highlight }) {
  return (
    <div className="flex flex-col items-center gap-1 bg-surface rounded-xl px-6 py-3 flex-1">
      <span className="text-xs uppercase tracking-widest text-muted">{label}</span>
      <span className={`text-3xl font-bold ${highlight ? 'text-accent' : 'text-content'}`}>
        {value}
      </span>
    </div>
  );
}
