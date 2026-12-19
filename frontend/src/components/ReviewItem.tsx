import type { Review } from '../api/client';

interface ReviewItemProps {
  review: Review;
  onDone: (id: number) => void;
}

export function ReviewItem({ review, onDone }: ReviewItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg bg-[#F7F6F3] p-3">
      <div>
        <p className="text-sm font-medium text-[#1F1E1B]">
          Step #{review.step_id}
        </p>
        <p className="text-xs text-[#55524B]">
          Interval: {review.interval_days} d · Due: {review.due_date}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onDone(review.id)}
        className="min-h-11 shrink-0 rounded-lg border border-[#CFCCC4] bg-white px-4 text-sm hover:bg-[#ECEAE4]"
      >
        Done
      </button>
    </li>
  );
}