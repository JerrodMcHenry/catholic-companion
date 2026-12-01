// The Rosary mysteries customarily suggested for each weekday (St John Paul II, Rosarium Virginis Mariae 38).
// A custom, never an obligation: any set may be prayed on any day. Shared by the homepage card, the Daily Catholic Companion
// and the Rosary page so all three always agree. Pure and tiny, so the homepage loads none of the prayer texts.

export type MysterySet = "Joyful" | "Luminous" | "Sorrowful" | "Glorious";

const SETS: MysterySet[] = ["Glorious", "Joyful", "Sorrowful", "Glorious", "Luminous", "Sorrowful", "Joyful"]; // Sunday … Saturday
export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** The suggested set for a date (YYYY-MM-DD), with the weekday it was chosen from. */
export function rosaryFor(iso: string): { set: MysterySet; weekday: string } {
  const wd = new Date(`${iso}T12:00:00Z`).getUTCDay();
  return { set: SETS[wd], weekday: WEEKDAYS[wd] };
}

/** The anchor of a set on the Rosary page (/prayer/rosary). */
export const mysteriesAnchor = (set: MysterySet) => `mysteries-${set.toLowerCase()}`;
