import { useEffect, useState } from 'react';
import { api, type Review } from '../api/client';
import { ReviewItem } from './ReviewItem';

interface DueReviewsListProps {
  refreshKey?: number;
}

export function DueReviewsList({ refreshKey = 0 }: DueReviewsListProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api
      .getDueReviews()
      .then((data) => {
        setReviews(data);
        setError(null);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  async function handleMarkDone(id: number) {
    try {
      await api.markReviewDone(id, true);
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update review');
    }
  }

  return (
    <section className="mb-8 rounded-2xl border border-[#E4E2DC] bg-white p-5 text-[#1F1E1B]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Review today</h2>
        {!loading && (
          <span className="rounded-full bg-[#ECEAE4] px-2.5 py-0.5 text-xs font-medium">
            {reviews.length}
          </span>
        )}
      </div>

      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}

      {loading ? (
        <p className="mt-3 text-sm text-[#55524B]">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="mt-3 text-sm text-[#55524B]">Nothing to review today.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {reviews.map((review) => (
            <ReviewItem key={review.id} review={review} onDone={handleMarkDone} />
          ))}
        </ul>
      )}
    </section>
  );
}