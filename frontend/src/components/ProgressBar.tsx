interface ProgressBarProps {
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#ECEAE4]">
      <div
        className="h-full rounded-full bg-[#3B4BD6] transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
