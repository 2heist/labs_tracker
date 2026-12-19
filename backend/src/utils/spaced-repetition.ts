export const DEFAULT_REVIEW_INTERVALS = [1, 3, 7, 14] as const;

export interface ReviewScheduleItem {
  interval_days: number;
  due_date: string; // 'YYYY-MM-DD'
}

export function getReviewDates(
  completedAt: Date,
  intervals: readonly number[] = DEFAULT_REVIEW_INTERVALS,
): ReviewScheduleItem[] {
  return intervals.map((interval_days) => {
    const date = new Date(completedAt);
    date.setUTCDate(date.getUTCDate() + interval_days);

    return {
      interval_days,
      due_date: date.toISOString().slice(0, 10),
    };
  });
}