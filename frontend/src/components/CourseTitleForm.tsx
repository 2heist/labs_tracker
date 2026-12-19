import { useState } from 'react';

interface CourseTitleFormProps {
  initialTitle: string;
  onSave: (title: string) => Promise<void>;
  onCancel: () => void;
}

export function CourseTitleForm({
  initialTitle,
  onSave,
  onCancel,
}: CourseTitleFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    try {
      setSaving(true);
      await onSave(trimmed);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-wrap items-center gap-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="min-h-11 flex-1 rounded-lg border border-[#CFCCC4] bg-white px-3 text-sm outline-none focus:border-[#3B4BD6]"
        autoFocus
      />
      <button
        type="submit"
        disabled={saving}
        className="min-h-11 rounded-lg bg-[#3B4BD6] px-4 text-sm text-white hover:opacity-90 disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save'}
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={saving}
        className="min-h-11 rounded-lg border border-[#CFCCC4] bg-white px-4 text-sm hover:bg-[#F7F6F3]"
      >
        Cancel
      </button>
    </form>
  );
}