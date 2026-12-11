import { capitalize, formatClock, formatDuration, formatInputNumber, parseDecimal } from '../format';

describe('parseDecimal', () => {
  it('accepts a dot or a comma as decimal separator', () => {
    expect(parseDecimal('82.5')).toBe(82.5);
    expect(parseDecimal('82,5')).toBe(82.5);
  });

  it('turns empty, invalid or negative input into 0', () => {
    expect(parseDecimal('')).toBe(0);
    expect(parseDecimal('abc')).toBe(0);
    expect(parseDecimal('-5')).toBe(0);
  });
});

describe('formatInputNumber', () => {
  it('shows 0 as an empty field and drops trailing zeros', () => {
    expect(formatInputNumber(0)).toBe('');
    expect(formatInputNumber(80)).toBe('80');
    expect(formatInputNumber(82.5)).toBe('82.5');
  });
});

describe('formatClock', () => {
  it('formats minutes and hours', () => {
    expect(formatClock(75)).toBe('1:15');
    expect(formatClock(3725)).toBe('1:02:05');
  });
});

describe('formatDuration', () => {
  it('uses minutes under an hour, then hours and minutes', () => {
    expect(formatDuration(45 * 60)).toBe('45 min');
    expect(formatDuration(75 * 60)).toBe('1 h 15 min');
  });
});

describe('capitalize', () => {
  it('uppercases the first letter', () => {
    expect(capitalize('chest')).toBe('Chest');
  });
});
