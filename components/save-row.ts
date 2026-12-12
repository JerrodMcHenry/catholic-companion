// Class names for a row that holds a card and its compact Save button (components/save-button.tsx). Plain data, not a
// client module, so server components can use the strings.
// Reflow (2026-12-12): side by side, unless the row is narrower than the card's 12rem minimum plus the button (only with
// greatly enlarged text on a narrow screen), when the button moves below the card, at the right. 12rem follows the text
// size; every phone at the standard text size keeps one row.
export const saveRow = "flex flex-wrap justify-end gap-2";
export const saveRowMain = "min-w-[min(100%,12rem)] flex-1";
