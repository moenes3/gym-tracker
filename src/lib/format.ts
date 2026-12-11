// Formatting and parsing helpers for what the user sees and types.

/** "chest" -> "Chest" */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Parses a number typed by the user. Accepts a comma as decimal separator ("82,5"),
 * since many European keyboards use it. Empty, invalid or negative input gives 0.
 */
export function parseDecimal(text: string): number {
  const value = Number(text.trim().replace(',', '.'));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Number for an input field: 0 becomes empty, at most 2 decimals, no trailing zeros. */
export function formatInputNumber(value: number): string {
  return value === 0 ? '' : String(Number(value.toFixed(2)));
}

/** 82.5 -> "82.5 kg" */
export function formatKg(value: number): string {
  return `${Number(value.toFixed(2))} kg`;
}

/** Large totals such as volume: 12345.6 -> "12,346 kg" */
export function formatVolume(valueKg: number): string {
  return `${Math.round(valueKg).toLocaleString()} kg`;
}

/** Live clock for timers: 75 -> "1:15", 3725 -> "1:02:05" */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = String(s % 60).padStart(2, '0');
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${seconds}` : `${minutes}:${seconds}`;
}

/** Workout length for lists: 2700 -> "45 min", 4500 -> "1 h 15 min" */
export function formatDuration(totalSeconds: number): string {
  const minutes = Math.round(totalSeconds / 60);
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

/** ISO date -> "Fri, 11 Dec" in the device's language */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

/** ISO date -> "18:30" in the device's format */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

/** Seconds between two ISO dates (or between a date and now). */
export function secondsBetween(startIso: string, endIso?: string | null): number {
  const end = endIso ? Date.parse(endIso) : Date.now();
  return Math.max(0, (end - Date.parse(startIso)) / 1000);
}
