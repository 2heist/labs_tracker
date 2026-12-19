export interface CourseRow {
    id: number;
    title: string;
    created_at: Date;
}

export interface StepRow {
    id: number;
    course_id: number;     
    title: string;
    note: string | null;  
    resource_url: string | null;
    completed_at: Date | null;
    position: number;
    created_at: Date;
}

export interface ReviewRow {
  id: number;
  step_id: number;
  interval_days: number;
  due_date: string;
  done: boolean;
}

export interface CreateCourseDto {
  title: string;
}

export interface UpdateCourseDto {
  title: string;
}

export interface CreateStepDto {
  course_id: number;
  title: string;
  note?: string;
  resource_url?: string;
  position?: number;
}

export interface UpdateStepDto {
  title?: string;
  note?: string | null;
  resource_url?: string | null;
  position?: number;
}

export interface ToggleStepDto {
  isCompleted: boolean;
}

export interface CreateReviewDto {
  step_id: number;
  interval_days: number;
  due_date: string;
}

export interface MarkReviewDoneDto {
  done?: boolean;
}