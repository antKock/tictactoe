---
title: 'TicTacToe — Human vs CPU'
slug: 'tictactoe-human-vs-cpu'
created: '2026-02-27'
status: 'Completed'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 16.1.6 App Router', 'React 19.2.3', 'Tailwind CSS v4', 'Geist Sans font', 'PostCSS']
files_to_modify:
  - 'app/page.js'
  - 'app/layout.js'
  - 'app/globals.css'
  - 'app/components/Board.jsx (CREATE)'
  - 'app/components/Cell.jsx (CREATE)'
  - 'app/components/ScoreBoard.jsx (CREATE)'
  - 'app/components/StatusMessage.jsx (CREATE)'
  - 'app/components/NewGameButton.jsx (CREATE)'
  - 'app/hooks/useGameLogic.js (CREATE)'
  - 'app/utils/cpuPlayer.js (CREATE)'
  - 'app/utils/gameHelpers.js (CREATE)'
code_patterns: ['Tailwind v4 @theme inline for color tokens', 'CSS custom properties on :root for palette', 'useState for game state', 'App Router (no pages dir)', 'Path alias @/ -> ./']
test_patterns: ['none — no test framework installed']
---

# Tech-Spec: TicTacToe — Human vs CPU

**Created:** 2026-02-27

## Overview

### Problem Statement

The project is a blank Next.js 16 boilerplate with no game logic, components, or styling beyond the default scaffold. A complete TicTacToe game needs to be built from scratch using React 19 and Tailwind v4.

### Solution

Build a single-page TicTacToe game with human (X) vs CPU (O) gameplay, basic-strategy AI, session-based score tracking, and a clean dark-themed UI. The app will use well-architected, modular React components with a centralized color scheme using CSS/Tailwind tokens so theming can evolve without touching component code. All files will be clearly commented for React beginners.

### Scope

**In Scope:**
- 3×3 interactive game board
- Human plays X, CPU plays O
- CPU basic strategy: take winning move if available → block player's winning move → otherwise random
- Score tracker (Wins / Losses / Draws) — in-memory, resets on page refresh
- New Game button to reset the board between rounds
- Clean dark theme (single, consistent)
- Modular React component architecture
- Centralized color scheme (CSS variables + Tailwind `@theme inline`) for easy future evolution
- File-level and component-level comments accessible to React beginners

**Out of Scope:**
- Human vs Human mode
- Difficulty selector
- LocalStorage persistence
- Start/menu screen or routing
- Light/dark mode toggle

## Context for Development

### Codebase Patterns

- **Framework**: Next.js 16.1.6 App Router — `app/` directory only, no `pages/`
- **Styling**: Tailwind CSS v4 via `@import "tailwindcss"` in `globals.css`. No `tailwind.config.js` — Tailwind v4 is config-file-free
- **Theme tokens**: `globals.css` uses `@theme inline { }` to register CSS custom properties as Tailwind utility classes (e.g. `--color-background` → `bg-background`). This is the established pattern to extend for our palette
- **Color palette location**: `:root` in `globals.css` — already has `--background` and `--foreground`. Extend here with all game-specific color vars
- **Fonts**: Geist Sans + Geist Mono loaded via `next/font/google` in `layout.js`, exposed as CSS vars, registered in `@theme inline`
- **Path alias**: `@/*` maps to `./` (jsconfig.json) — use `@/app/components/...` for imports
- **State management**: No external library — `useState` + `useEffect` is the pattern
- **No existing components** — confirmed clean slate, building `app/components/` from scratch
- **No test framework** — no Jest, Vitest, or Testing Library installed

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `app/page.js` | Entry point — replace boilerplate with composed game layout |
| `app/layout.js` | Root layout — update metadata title/description |
| `app/globals.css` | Global styles — extend `:root` and `@theme inline` with game color palette |
| `app/components/Board.jsx` | CREATE — renders the 3×3 grid, maps over cells |
| `app/components/Cell.jsx` | CREATE — single clickable cell displaying X, O, or empty |
| `app/components/ScoreBoard.jsx` | CREATE — displays Wins / Losses / Draws counters |
| `app/components/StatusMessage.jsx` | CREATE — shows current turn, winner, or draw message |
| `app/components/NewGameButton.jsx` | CREATE — resets the board for a new round |
| `app/hooks/useGameLogic.js` | CREATE — all game state + CPU scheduling via useEffect |
| `app/utils/cpuPlayer.js` | CREATE — pure function: basic strategy AI (win → block → random) |
| `app/utils/gameHelpers.js` | CREATE — pure functions: checkWinner, isDraw, getWinningLine |
| `postcss.config.mjs` | Confirms Tailwind v4 PostCSS plugin — no changes needed |
| `jsconfig.json` | Confirms `@/` path alias — use throughout |

### Technical Decisions

- **Color palette via CSS custom properties + `@theme inline`**: Add game-specific vars to `:root` in `globals.css`. Register them in `@theme inline` so Tailwind utilities like `bg-surface` and `text-accent` work automatically. Changing the theme = editing one block in `globals.css`
- **Component folder**: `app/components/` — one file per component, one responsibility, top-level JSDoc comment on every file
- **Game logic in a custom hook**: `app/hooks/useGameLogic.js` — owns all `useState`, derived values, and CPU scheduling via `useEffect`. Components receive values and callbacks as props only — purely presentational
- **CPU logic as a pure utility**: `app/utils/cpuPlayer.js` — stateless `getCpuMove(board)` returns the chosen cell index. Easy to read, test, and swap for smarter logic later
- **Game helpers as pure utilities**: `app/utils/gameHelpers.js` — `checkWinner(board)`, `isDraw(board)`, `getWinningLine(board)` — no side effects, no React dependencies
- **CPU delay**: 400ms `setTimeout` in the hook before the CPU move fires — feels natural, not instant
- **Winning line highlight**: `getWinningLine` returns the 3 winning cell indices; passed down to `Board` → `Cell` so winning cells can be styled differently

## Implementation Plan

### Tasks

Tasks are ordered by dependency — lowest-level utilities first, UI components next, hook last, page assembly final.

- [x] Task 1: Create game helper utilities
  - File: `app/utils/gameHelpers.js` (CREATE)
  - Action: Create and export three pure functions:
    - `checkWinner(board)` — accepts array of 9 values ('X'/'O'/null). Checks all 8 winning lines ([0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]). Returns 'X', 'O', or null
    - `getWinningLine(board)` — returns the array of 3 winning indices (e.g. [0,1,2]), or null if no winner
    - `isDraw(board)` — returns true if all 9 cells are filled and checkWinner returns null
  - Notes: No imports needed. Add JSDoc to each function explaining its purpose and parameters. Export the winning lines array as a named constant `WINNING_LINES` so cpuPlayer.js can reuse it

- [x] Task 2: Create CPU player utility
  - File: `app/utils/cpuPlayer.js` (CREATE)
  - Action: Create and export one pure function `getCpuMove(board)`:
    - Import `WINNING_LINES` from `gameHelpers.js`
    - Step 1 — Win: Loop over WINNING_LINES; if two cells are 'O' and the third is null, return that null index
    - Step 2 — Block: Loop over WINNING_LINES; if two cells are 'X' and the third is null, return that null index
    - Step 3 — Random: Collect all null indices, return a random one
  - Notes: Add JSDoc explaining the three-step strategy. The function is stateless — it only reads the board array

- [x] Task 3: Define the color palette in globals.css
  - File: `app/globals.css` (MODIFY)
  - Action: Replace the existing `:root` and `@theme inline` blocks with an extended version:
    - In `:root`, keep `--background` and `--foreground` and add:
      - `--color-surface: #1a1a1a` — card/container background
      - `--color-cell: #242424` — individual cell background
      - `--color-cell-hover: #2e2e2e` — cell background on hover
      - `--color-border: #2d2d2d` — grid line color
      - `--color-accent: #6366f1` — primary accent (indigo)
      - `--color-text-primary: #f0f0f0` — main readable text
      - `--color-text-muted: #6b7280` — secondary/label text
      - `--color-x: #6366f1` — X marker color (indigo)
      - `--color-o: #f43f5e` — O marker color (rose)
      - `--color-win: #22c55e` — winning cell highlight (green)
    - In `@theme inline`, register every new var as a Tailwind token (e.g. `--color-surface: var(--color-surface)`)
    - Update `--background` to `#0f0f0f` (darker base for the dark theme)
  - Notes: All component colors must reference only these tokens — never hardcoded hex values in components

- [x] Task 4: Create the Cell component
  - File: `app/components/Cell.jsx` (CREATE)
  - Action: Create a `Cell` component with props: `value` (null/'X'/'O'), `index` (number), `onClick` (function), `isWinningCell` (boolean), `disabled` (boolean)
    - Render a `<button>` element
    - Display `value` ('X' or 'O') or empty string when null
    - Apply `text-x` color when value is 'X', `text-o` when 'O'
    - Apply `bg-win` background highlight when `isWinningCell` is true, otherwise `bg-cell`
    - Apply `hover:bg-cell-hover` when not disabled and cell is empty
    - Set `disabled` attribute and `cursor-not-allowed` when `disabled` is true or value is not null
    - Cell should be a square (use `aspect-square`) and display value centered
  - Notes: Add file-level JSDoc. Use Tailwind utility classes referencing the color tokens from Task 3

- [x] Task 5: Create the Board component
  - File: `app/components/Board.jsx` (CREATE)
  - Action: Create a `Board` component with props: `board` (array of 9), `onCellClick` (function), `winningLine` (array of 3 indices or null), `disabled` (boolean)
    - Render a `<div>` with a 3×3 CSS grid layout (`grid grid-cols-3`)
    - Apply `border-border` colored borders between cells using `gap` or border utilities
    - Map over the `board` array (indices 0–8), rendering a `Cell` for each
    - Pass `isWinningCell={winningLine?.includes(index)}` to each Cell
    - Pass `disabled` down to each Cell
  - Notes: Add file-level JSDoc. The board array index directly corresponds to cell position (0=top-left, 8=bottom-right)

- [x] Task 6: Create the ScoreBoard component
  - File: `app/components/ScoreBoard.jsx` (CREATE)
  - Action: Create a `ScoreBoard` component with props: `score` ({ wins: number, losses: number, draws: number })
    - Render three stat blocks side-by-side: "You" (wins), "CPU" (losses), "Draws"
    - Each block shows a label in `text-muted` and the count in `text-primary` with a larger font size
    - Use `text-accent` or `text-win` to make the score numbers visually prominent
  - Notes: Add file-level JSDoc. Keep purely presentational — no logic, just display

- [x] Task 7: Create the StatusMessage component
  - File: `app/components/StatusMessage.jsx` (CREATE)
  - Action: Create a `StatusMessage` component with props: `gameStatus` ('playing'/'won'/'lost'/'draw'), `isPlayerTurn` (boolean)
    - When `gameStatus === 'playing'` and `isPlayerTurn`: display "Your turn"
    - When `gameStatus === 'playing'` and not `isPlayerTurn`: display "CPU is thinking..."
    - When `gameStatus === 'won'`: display "You win!"
    - When `gameStatus === 'lost'`: display "CPU wins"
    - When `gameStatus === 'draw'`: display "It's a draw"
  - Notes: Add file-level JSDoc. Style win/loss/draw messages differently from playing state (e.g. larger font, accent color for win)

- [x] Task 8: Create the NewGameButton component
  - File: `app/components/NewGameButton.jsx` (CREATE)
  - Action: Create a `NewGameButton` component with props: `onClick` (function)
    - Render a single `<button>` with label "New Game"
    - Style with `bg-accent` background, `text-white`, rounded corners, hover effect
  - Notes: Add file-level JSDoc. Purely presentational

- [x] Task 9: Create the useGameLogic hook
  - File: `app/hooks/useGameLogic.js` (CREATE)
  - Action: Create and export a custom hook `useGameLogic()` that encapsulates all game state:
    - **State**: `board` (array of 9 nulls), `currentPlayer` ('X'), `gameStatus` ('playing'/'won'/'lost'/'draw'), `winningLine` (null), `score` ({ wins:0, losses:0, draws:0 })
    - **`handleCellClick(index)`**: Guard — ignore if gameStatus !== 'playing', currentPlayer !== 'X', or cell not null. Place 'X' at index. Call `checkWinner` and `getWinningLine` on new board. If X wins: set gameStatus='won', winningLine, increment score.wins. Else if isDraw: set gameStatus='draw', increment score.draws. Else: set currentPlayer='O'
    - **`useEffect`** watching `[currentPlayer, gameStatus]`: When `currentPlayer === 'O'` and `gameStatus === 'playing'`, schedule a `setTimeout` of 400ms that: calls `getCpuMove(board)`, places 'O' at result, checks winner/draw, updates gameStatus/winningLine/score/currentPlayer accordingly. Return a cleanup function that calls `clearTimeout` to prevent stale state updates
    - **`handleNewGame()`**: Reset board to 9 nulls, currentPlayer to 'X', gameStatus to 'playing', winningLine to null. Leave score unchanged
    - **Returns**: `{ board, currentPlayer, gameStatus, winningLine, score, handleCellClick, handleNewGame }`
  - Notes: Add file-level JSDoc and inline comments on each section. The `useEffect` cleanup is important — without it, a timeout scheduled on an unmounted component will try to call setState and throw a warning

- [x] Task 10: Assemble the game page
  - File: `app/page.js` (MODIFY)
  - Action: Replace the entire boilerplate content with the game layout:
    - Mark as `'use client'` at top (required because the page uses React state via the hook)
    - Import `useGameLogic` from `@/app/hooks/useGameLogic`
    - Import all five components from `@/app/components/`
    - Destructure all values from `useGameLogic()`
    - Derive `isPlayerTurn = currentPlayer === 'X'`
    - Derive `isBoardDisabled = gameStatus !== 'playing' || !isPlayerTurn`
    - Layout: centered column on a `bg-background` full-screen page
      - Game title "Tic Tac Toe" (large heading)
      - `<ScoreBoard score={score} />`
      - `<StatusMessage gameStatus={gameStatus} isPlayerTurn={isPlayerTurn} />`
      - `<Board board={board} onCellClick={handleCellClick} winningLine={winningLine} disabled={isBoardDisabled} />`
      - `<NewGameButton onClick={handleNewGame} />`
  - Notes: The `'use client'` directive is required at the top of any Next.js App Router page that uses React hooks

- [x] Task 11: Update layout metadata
  - File: `app/layout.js` (MODIFY)
  - Action: Update the `metadata` export:
    - `title`: "TicTacToe"
    - `description`: "Human vs CPU TicTacToe game"
  - Notes: Small change — no structural modifications needed

### Acceptance Criteria

- [ ] AC 1: Given the page loads fresh, when the game renders, then a 3×3 empty board is shown, the score reads 0/0/0, and the status reads "Your turn"

- [ ] AC 2: Given it is the human's turn, when the human clicks an empty cell, then an X appears in that cell and the status changes to "CPU is thinking..."

- [ ] AC 3: Given the human has just placed X, when approximately 400ms elapses, then the CPU places an O in a valid empty cell and the status returns to "Your turn"

- [ ] AC 4: Given there is a cell that would give the CPU a winning line (two O's + one empty), when the CPU calculates its move, then it plays that winning cell

- [ ] AC 5: Given there is no winning move for CPU but a cell would complete a winning line for the human (two X's + one empty), when the CPU calculates its move, then it plays that blocking cell

- [ ] AC 6: Given a player completes a winning line, when the winning move is played, then the three winning cells are highlighted in green, the status displays the winner, and the appropriate score counter increments by 1

- [ ] AC 7: Given all 9 cells are filled with no winner, when the last move is placed, then the status shows "It's a draw" and the Draws counter increments by 1

- [ ] AC 8: Given the game is over (any end state), when the human clicks any cell on the board, then nothing happens and no state changes

- [ ] AC 9: Given any game state, when the "New Game" button is clicked, then the board resets to empty, currentPlayer resets to X, status resets to "Your turn", and the score is preserved

- [ ] AC 10: Given the game color variables in `globals.css` `:root` are changed to different hex values, when the page is reloaded, then all components reflect the new colors with zero changes to any component file

## Additional Context

### Dependencies

No new npm packages required. All functionality built with:
- Next.js 16.1.6 (already installed)
- React 19.2.3 (already installed)
- Tailwind CSS v4 (already installed)

### Testing Strategy

No automated tests in scope — no test framework is installed. Manual verification steps:

1. Load the page — verify empty board, 0/0/0 score, "Your turn" status
2. Click a cell — verify X appears, CPU responds after ~400ms
3. Play to a CPU win — verify O wins are detected, highlighted, score updates
4. Play to a human win — verify X wins are detected, highlighted, score updates
5. Fill board with no winner — verify draw is detected, score updates
6. Click cells after game ends — verify board is locked
7. Click "New Game" mid-game — verify board resets, score persists
8. Edit a color value in `globals.css` `:root` — verify theme changes propagate everywhere

### Notes

- This is Anthony's first BMAD project — code should be beginner-friendly with comments explaining the "why", not just the "what"
- Keep components small and single-purpose — they serve as learning examples
- The CPU `useEffect` cleanup (`clearTimeout`) is the trickiest part — add an explanatory comment so a beginner understands why it's needed
- Future enhancements already architected for: swap `getCpuMove` in `cpuPlayer.js` for minimax (difficulty upgrade), add vars to `:root` for a light theme, add `localStorage` save/load in the hook only

## Review Notes

- Adversarial review completed
- Findings: 12 total, 10 fixed, 1 skipped (undecided), 1 skipped (noise)
- Resolution approach: auto-fix

**Fixes applied:**
- F1 (Critical): Renamed `:root` vars to short names (`--surface`, `--cell`, etc.) so `@theme inline` tokens (`--color-surface: var(--surface)`) avoid circular CSS references
- F2 (High): Replaced stale `board` closure with `boardRef` (`useRef`) — always current, no eslint-disable needed
- F3 (High): Added explicit comment to `applyMove` explaining why it's safe from stale closures (only calls stable state setters)
- F4 (Medium): Expanded `clearTimeout` cleanup comment to include the "New Game while CPU is thinking" scenario
- F5 (Medium): Removed `'use client'` from `useGameLogic.js` — only component files need this directive
- F6 (Medium): Replaced multiline template literal `className` in `Cell.jsx` with `[].filter(Boolean).join(' ')` array pattern
- F7 (Medium): Renamed `losses` → `cpuWins` in score state for semantic clarity
- F9 (Low): Renamed `--color-text-primary`/`--color-text-muted` → `--content`/`--muted` — Tailwind classes are now clean `text-content`/`text-muted`
- F10 (Low): Replaced per-cell `border border-border` with Board `bg-border gap-[2px] overflow-hidden` — eliminates double-border at cell boundaries
- F11 (Low): Exported `findWinningMove` from `cpuPlayer.js` for independent testability
