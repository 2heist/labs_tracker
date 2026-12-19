import { useState } from 'react';

interface AddStepFormProps {
  onAdd: (data: {
    title: string;
    note?: string;
    resource_url?: string;
  }) => Promise<void>;
}

export function AddStepForm({ onAdd }: AddStepFormProps) {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedNote = note.trim();
    const trimmedUrl = url.trim();

    if (!trimmedTitle) {
      setError('Step title is required');
      return;
    }

    if (trimmedUrl) {
      try {
        new URL(trimmedUrl);
      } catch {
        setError('Invalid URL (include https://)');
        return;
      }
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await onAdd({
        title: trimmedTitle,
        note: trimmedNote || undefined,
        resource_url: trimmedUrl || undefined,
      });
      setTitle('');
      setNote('');
      setUrl('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create step');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-2 border-t border-[#E4E2DC] pt-4">
      <input
        type="text"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError(null);
        }}
        placeholder="New step title *"
        className="min-h-11 w-full rounded-lg border border-[#CFCCC4] bg-white px-3 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
      />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (optional)"
          className="min-h-11 rounded-lg border border-[#CFCCC4] bg-white px-3 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
        />
        <input
          type="url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (error) setError(null);
          }}
          placeholder="https://... (optional)"
          className="min-h-11 rounded-lg border border-[#CFCCC4] bg-white px-3 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
        />
      </div>
      {error && <p className="text-xs text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-11 rounded-lg bg-[#1F1E1B] px-4 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
      >
        {isSubmitting ? 'Adding...' : 'Add step'}
      </button>
    </form>
  );
}