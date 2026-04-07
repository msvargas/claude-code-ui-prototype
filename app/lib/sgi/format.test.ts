import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { formatRelativeTime } from './format';

describe('formatRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns "hace unos segundos" for < 60 seconds', () => {
    const date = new Date();
    vi.advanceTimersByTime(30_000);
    expect(formatRelativeTime(date)).toBe('hace unos segundos');
  });

  it('returns "hace 3 min" for 3 minutes ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(3 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 3 min');
  });

  it('returns "hace 1 hora" (singular) for 1 hour ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 1 hora');
  });

  it('returns "hace 2 horas" (plural) for 2 hours ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(2 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 2 horas');
  });

  it('returns "hace 1 día" (singular) for 1 day ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(24 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 1 día');
  });

  it('returns "hace 3 días" (plural) for 3 days ago', () => {
    const date = new Date();
    vi.advanceTimersByTime(3 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(date)).toBe('hace 3 días');
  });
});
