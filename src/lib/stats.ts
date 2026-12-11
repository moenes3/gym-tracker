// Pure statistics functions. No database or UI code here, so they are easy to unit-test.
// Units: weight in kg, distance in metres, duration in seconds.

export interface RepsAndWeight {
  reps: number;
  weightKg: number;
}

/**
 * Estimated one-rep max (Epley formula): weight × (1 + reps / 30).
 * A single rep returns the weight itself, since that set already is a one-rep max.
 */
export function estimateOneRepMax(weightKg: number, reps: number): number {
  if (weightKg <= 0 || reps <= 0) return 0;
  if (reps === 1) return weightKg;
  return weightKg * (1 + reps / 30);
}

/** Training volume: sum of reps × weight over all sets. */
export function totalVolume(sets: RepsAndWeight[]): number {
  return sets.reduce((sum, set) => sum + set.reps * set.weightKg, 0);
}

/** Running pace in minutes per km, or null when there is no distance. */
export function runningPaceMinPerKm(durationSec: number, distanceM: number): number | null {
  if (distanceM <= 0) return null;
  return durationSec / 60 / (distanceM / 1000);
}

/** Swimming pace in minutes per 100 m, or null when there is no distance. */
export function swimPaceMinPer100m(durationSec: number, distanceM: number): number | null {
  if (distanceM <= 0) return null;
  return durationSec / 60 / (distanceM / 100);
}

/** Swim distance in metres from the pool length and the number of lengths. */
export function swimDistanceM(poolLengthM: number, lengths: number): number {
  return poolLengthM * lengths;
}

/** Average speed in km/h, or null when there is no duration. */
export function averageSpeedKmh(durationSec: number, distanceM: number): number | null {
  if (durationSec <= 0) return null;
  return distanceM / 1000 / (durationSec / 3600);
}

/** Rounds to a fixed number of decimals (2 by default) so values are shown consistently. */
export function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}
