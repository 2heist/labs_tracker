import { useState } from 'react';
import type { Step } from '../api/client';

interface StepEditFormProps {
  step: Step;
  onSave: (data: {
    title: string;
    note: string | null;
    resource_url: string | null;
  }) => Promise<void>;
  onCancel: () => void;
}

export function StepEditForm({ step, onSave, onCancel }: StepEditFormProps) {
  const [title, setTitle] = useState(step.title);
  const [note, setNote] = useState(step.note ?? '');
  const [url, setUrl] = useState(step.resource_url ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedUrl = url.trim();

    if (!trimmedTitle) {
      setError('Title is required');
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
      setSaving(true);
      setError(null);
      await onSave({
        title: trimmedTitle,
        note: note.trim() || null,
        resource_url: trimmedUrl || null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update step');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Step title *"
        className="w-full rounded-lg border border-[#CFCCC4] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
      />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (optional)"
          className="rounded-lg border border-[#CFCCC4] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
        />
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://..."
          className="rounded-lg border border-[#CFCCC4] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none focus:border-[#3B4BD6]"
        />
      </div>
      {error && <p className="text-xs text-red-700">{error}</p>}
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={saving}
          className="min-h-9 rounded-lg bg-[#3B4BD6] px-3 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="min-h-9 rounded-lg border border-[#CFCCC4] bg-white px-3 text-xs text-[#1F1E1B] hover:bg-[#ECEAE4]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}