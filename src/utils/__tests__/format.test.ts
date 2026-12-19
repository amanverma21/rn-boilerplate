import { formatCompactNumber, formatRelativeTime, maskString, truncate } from '../format';

describe('format', () => {
  it('formats compact numbers', () => {
    expect(formatCompactNumber(1500)).toBe('1.5K');
  });

  it('formats relative time', () => {
    const now = Date.UTC(2026, 0, 10, 12);
    expect(formatRelativeTime(now - 5 * 60_000, now)).toBe('5 minutes ago');
    expect(formatRelativeTime(now - 86_400_000, now)).toBe('yesterday');
    expect(formatRelativeTime(now, now)).toBe('now');
  });

  it('truncates with an ellipsis', () => {
    expect(truncate('hello world', 6)).toBe('hello…');
    expect(truncate('hi', 6)).toBe('hi');
  });

  it('masks all but the last characters', () => {
    expect(maskString('9876543210', 4)).toBe('••••••3210');
  });
});
