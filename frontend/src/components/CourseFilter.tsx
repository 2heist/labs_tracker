export type CourseFilterValue = 'all' | 'in_progress' | 'completed';

interface CourseFilterProps {
  value: CourseFilterValue;
  onChange: (value: CourseFilterValue) => void;
}

const OPTIONS: { value: CourseFilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
];

export function CourseFilter({ value, onChange }: CourseFilterProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`min-h-9 rounded-full border px-4 text-sm transition-colors ${
              active
                ? 'border-[#1F1E1B] bg-[#1F1E1B] text-white'
                : 'border-[#CFCCC4] bg-white text-[#55524B] hover:bg-[#ECEAE4]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}