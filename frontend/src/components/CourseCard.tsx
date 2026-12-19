import { useEffect, useState } from 'react';
import { api, type Course, type Step } from '../api/client';
import { ProgressBar } from './ProgressBar';
import { StepItem } from './StepItem';
import { AddStepForm } from './AddStepForm';
import { CourseTitleForm } from './CourseTitleForm';
import { CourseCardHeader } from './CourseCardHeader';

interface CourseCardProps {
  course: Course;
  onDeleteCourse: (id: number) => void;
  onUpdateCourse: (id: number, title: string) => Promise<void>;
  onStepsChange?: () => void;
  onProgressChange?: (courseId: number, isCompleted: boolean) => void;
}

export function CourseCard({
  course,
  onDeleteCourse,
  onUpdateCourse,
  onStepsChange,
  onProgressChange,
}: CourseCardProps) {
  const [steps, setSteps] = useState<Step[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    api
      .getSteps(course.id)
      .then((data) => {
        setSteps(data);
        setError(null);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [course.id]);

  const totalSteps = steps.length;
  const completedSteps = steps.filter((s) => s.completed_at !== null).length;
  const progress =
    totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
  const isCompleted = totalSteps > 0 && completedSteps === totalSteps;

  useEffect(() => {
    if (!isLoading) {
      onProgressChange?.(course.id, isCompleted);
    }
  }, [course.id, isCompleted, isLoading, onProgressChange]);

  async function handleSaveTitle(title: string) {
    try {
      setError(null);
      await onUpdateCourse(course.id, title);
      setIsEditingTitle(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update course');
    }
  }

  async function handleToggleStep(step: Step) {
    try {
      setError(null);
      const updated = await api.toggleStep(step.id, step.completed_at === null);
      setSteps((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      onStepsChange?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle step');
    }
  }

  async function handleAddStep(data: {
    title: string;
    note?: string;
    resource_url?: string;
  }) {
    try {
      setError(null);
      const created = await api.createStep(course.id, data);
      setSteps((prev) => [...prev, created]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create step');
    }
  }

  async function handleUpdateStep(
    id: number,
    data: { title: string; note: string | null; resource_url: string | null },
  ) {
    const updated = await api.updateStep(id, data);
    setSteps((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  }

  async function handleDeleteStep(stepId: number) {
    try {
      setError(null);
      await api.deleteStep(stepId);
      setSteps((prev) => prev.filter((s) => s.id !== stepId));
      onStepsChange?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete step');
    }
  }

  return (
    <div className="rounded-2xl border border-[#E4E2DC] bg-white p-5 text-[#1F1E1B]">
      {isEditingTitle ? (
        <CourseTitleForm
          initialTitle={course.title}
          onSave={handleSaveTitle}
          onCancel={() => {
            setIsEditingTitle(false);
            setError(null);
          }}
        />
      ) : (
        <CourseCardHeader
          title={course.title}
          isLoading={isLoading}
          completedSteps={completedSteps}
          totalSteps={totalSteps}
          progress={progress}
          isOpen={isOpen}
          onToggleOpen={() => setIsOpen((prev) => !prev)}
          onStartEdit={() => setIsEditingTitle(true)}
          onDelete={() => onDeleteCourse(course.id)}
        />
      )}

      <ProgressBar progress={progress} />

      {error && (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
          {error}
        </p>
      )}

      {isOpen && (
        <div className="mt-4 border-t border-[#E4E2DC] pt-4">
          {steps.length === 0 ? (
            <p className="text-sm text-[#55524B]">
              No steps yet. Add the first one below.
            </p>
          ) : (
            <ul className="space-y-2">
              {steps.map((step) => (
                <StepItem
                  key={step.id}
                  step={step}
                  onToggle={handleToggleStep}
                  onDelete={handleDeleteStep}
                  onUpdate={handleUpdateStep}
                />
              ))}
            </ul>
          )}

          <AddStepForm onAdd={handleAddStep} />
        </div>
      )}
    </div>
  );
}