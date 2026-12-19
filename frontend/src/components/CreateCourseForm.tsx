import { useState } from 'react';

interface CreateCourseFormProps {
  onCreate: (title: string) => Promise<void>;
}

export function CreateCourseForm({ onCreate }: CreateCourseFormProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError('Course title is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await onCreate(trimmed);
      setTitle('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create course');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError(null);
          }}
          placeholder="New course title..."
          className="min-h-11 flex-1 rounded-xl border border-[#CFCCC4] bg-white px-4 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-11 rounded-xl bg-[#3B4BD6] px-5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          {isSubmitting ? 'Adding...' : 'Add course'}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
    </form>
  );
}