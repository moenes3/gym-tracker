import {
  averageSpeedKmh,
  estimateOneRepMax,
  round,
  runningPaceMinPerKm,
  swimDistanceM,
  swimPaceMinPer100m,
  totalVolume,
} from '../stats';

describe('estimateOneRepMax', () => {
  it('applies the Epley formula', () => {
    // 80 × (1 + 8/30) = 101.33
    expect(round(estimateOneRepMax(80, 8))).toBe(101.33);
  });

  it('returns the weight itself for a single rep', () => {
    expect(estimateOneRepMax(100, 1)).toBe(100);
  });

  it('returns 0 for empty sets', () => {
    expect(estimateOneRepMax(0, 10)).toBe(0);
    expect(estimateOneRepMax(60, 0)).toBe(0);
  });
});

describe('totalVolume', () => {
  it('sums reps × weight', () => {
    const sets = [
      { reps: 10, weightKg: 60 },
      { reps: 10, weightKg: 60 },
      { reps: 10, weightKg: 60 },
    ];
    expect(totalVolume(sets)).toBe(1800);
  });

  it('is 0 with no sets', () => {
    expect(totalVolume([])).toBe(0);
  });
});

describe('cardio', () => {
  it('running pace: 30 min over 5 km is 6 min/km', () => {
    expect(runningPaceMinPerKm(30 * 60, 5000)).toBe(6);
  });

  it('swim distance and pace: 40 lengths of 25 m in 20 min', () => {
    const distance = swimDistanceM(25, 40);
    expect(distance).toBe(1000);
    expect(swimPaceMinPer100m(20 * 60, distance)).toBe(2);
  });

  it('average speed: 20 km in 40 min is 30 km/h', () => {
    expect(averageSpeedKmh(40 * 60, 20000)).toBe(30);
  });

  it('returns null instead of dividing by zero', () => {
    expect(runningPaceMinPerKm(600, 0)).toBeNull();
    expect(swimPaceMinPer100m(600, 0)).toBeNull();
    expect(averageSpeedKmh(0, 1000)).toBeNull();
  });
});
