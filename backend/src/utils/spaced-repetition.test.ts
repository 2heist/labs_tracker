import { describe, it, expect } from 'vitest';
import { getReviewDates } from './spaced-repetition.js';

describe('getReviewDates', () => {
  it('returns 4 review dates with default intervals [1, 3, 7, 14]', () => {
    const baseDate = new Date('2026-03-01T10:00:00.000Z');
    const result = getReviewDates(baseDate);

    expect(result).toEqual([
      { interval_days: 1, due_date: '2026-03-02' },
      { interval_days: 3, due_date: '2026-03-04' },
      { interval_days: 7, due_date: '2026-03-08' },
      { interval_days: 14, due_date: '2026-03-15' },
    ]);
  });

  it('handles month and year rollover correctly', () => {
    const baseDate = new Date('2026-12-28T23:59:59.000Z');
    const result = getReviewDates(baseDate);

    expect(result).toEqual([
      { interval_days: 1, due_date: '2026-12-29' },
      { interval_days: 3, due_date: '2026-12-31' },
      { interval_days: 7, due_date: '2027-01-04' },
      { interval_days: 14, due_date: '2027-01-11' },
    ]);
  });

  it('supports custom intervals', () => {
    const baseDate = new Date('2026-05-10T00:00:00.000Z');
    const result = getReviewDates(baseDate, [2, 5]);

    expect(result).toEqual([
      { interval_days: 2, due_date: '2026-05-12' },
      { interval_days: 5, due_date: '2026-05-15' },
    ]);
  });

  it('does not mutate the original Date object', () => {
    const baseDate = new Date('2026-06-15T12:00:00.000Z');
    const originalTime = baseDate.getTime();

    getReviewDates(baseDate);

    expect(baseDate.getTime()).toBe(originalTime);
  });

  it('returns an empty array when given empty intervals', () => {
    const baseDate = new Date('2026-06-15T12:00:00.000Z');
    expect(getReviewDates(baseDate, [])).toEqual([]);
  });
});