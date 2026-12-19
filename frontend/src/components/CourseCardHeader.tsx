interface CourseCardHeaderProps {
  title: string;
  isLoading: boolean;
  completedSteps: number;
  totalSteps: number;
  progress: number;
  isOpen: boolean;
  onToggleOpen: () => void;
  onStartEdit: () => void;
  onDelete: () => void;
}

export function CourseCardHeader({
  title,
  isLoading,
  completedSteps,
  totalSteps,
  progress,
  isOpen,
  onToggleOpen,
  onStartEdit,
  onDelete,
}: CourseCardHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <button type="button" onClick={onToggleOpen} className="min-h-11 flex-1 text-left">
        <h2 className="text-lg font-semibold transition-colors hover:text-[#3B4BD6]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[#55524B]">
          {isLoading
            ? 'Loading steps...'
            : `${completedSteps} / ${totalSteps} steps completed (${progress}%)`}
        </p>
      </button>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onStartEdit}
          className="min-h-11 rounded-lg border border-[#CFCCC4] bg-white px-4 text-sm hover:bg-[#F7F6F3]"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onToggleOpen}
          className="min-h-11 rounded-lg border border-[#CFCCC4] bg-white px-4 text-sm hover:bg-[#F7F6F3]"
        >
          {isOpen ? 'Collapse' : 'Open'}
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="min-h-11 rounded-lg px-4 text-sm text-red-700 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}