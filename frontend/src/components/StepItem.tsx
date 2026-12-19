import { useState } from 'react';
import type { Step } from '../api/client';
import { StepEditForm } from './StepEditForm';

interface StepItemProps {
  step: Step;
  onToggle: (step: Step) => void;
  onDelete: (id: number) => void;
  onUpdate: (
    id: number,
    data: { title: string; note: string | null; resource_url: string | null },
  ) => Promise<void>;
}

export function StepItem({ step, onToggle, onDelete, onUpdate }: StepItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const done = step.completed_at !== null;

  if (isEditing) {
    return (
      <li className="rounded-lg bg-[#F7F6F3] p-3">
        <StepEditForm
          step={step}
          onSave={async (data) => {
            await onUpdate(step.id, data);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="flex items-start justify-between gap-3 rounded-lg bg-[#F7F6F3] p-3">
      <label className="flex flex-1 cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={done}
          onChange={() => onToggle(step)}
          className="mt-1 h-4 w-4 accent-[#3B4BD6]"
        />
        <div className="flex-1">
          <span
            className={`block text-sm font-medium ${
              done ? 'text-[#55524B] line-through' : 'text-[#1F1E1B]'
            }`}
          >
            {step.title}
          </span>
          {step.note && (
            <p className="mt-0.5 text-xs text-[#55524B]">{step.note}</p>
          )}
          {step.resource_url && (
            <a
              href={step.resource_url}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-xs text-[#3B4BD6] hover:underline"
            >
              {step.resource_url}
            </a>
          )}
        </div>
      </label>

      <div className="flex shrink-0 items-center">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          aria-label="Edit step"
          className="min-h-11 min-w-11 text-xs text-[#55524B] hover:text-[#1F1E1B]"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(step.id)}
          aria-label="Delete step"
          className="min-h-11 min-w-11 text-xs text-[#55524B] hover:text-red-700"
        >
          ✕
        </button>
      </div>
    </li>
  );
}