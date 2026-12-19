const API_URL = import.meta.env.VITE_API_URL;

export interface Course {
  id: number;
  title: string;
  created_at: string;
}

export interface Step {
  id: number;
  course_id: number;
  title: string;
  note: string | null;
  resource_url: string | null;
  completed_at: string | null;
  position: number;
  created_at: string;
}

export interface Review {
  id: number;
  step_id: number;
  interval_days: number;
  due_date: string;
  done: boolean;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed: ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  // Courses
  getCourses: () => request<Course[]>('/courses'),
  createCourse: (title: string) =>
    request<Course>('/courses', {
      method: 'POST',
      body: JSON.stringify({ title }),
    }),
  deleteCourse: (id: number) =>
    request<void>(`/courses/${id}`, { method: 'DELETE' }),

  updateCourse: (id: number, title: string) =>
    request<Course>(`/courses/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ title }),
    }),

  // Steps
  getSteps: (courseId: number) => request<Step[]>(`/courses/${courseId}/steps`),
  createStep: (
    courseId: number,
    data: { title: string; note?: string; resource_url?: string },
  ) =>
    request<Step>(`/courses/${courseId}/steps`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  toggleStep: (id: number, isCompleted: boolean) =>
    request<Step>(`/steps/${id}/toggle`, {
      method: 'PATCH',
      body: JSON.stringify({ isCompleted }),
    }),
  deleteStep: (id: number) =>
    request<void>(`/steps/${id}`, { method: 'DELETE' }),

  updateStep: (
    id: number,
    data: { title?: string; note?: string | null; resource_url?: string | null },
  ) =>
    request<Step>(`/steps/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  //Reviews
  getDueReviews: (date?: string) =>
    request<Review[]>(date ? `/reviews/due?date=${encodeURIComponent(date)}` : '/reviews/due'),
  markReviewDone: (id: number, done: boolean = true) =>
    request<Review>(`/reviews/${id}/done`, {
      method: 'PATCH',
      body: JSON.stringify({ done }),
    }),
};