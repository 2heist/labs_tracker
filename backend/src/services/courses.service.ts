import type { CourseRepository } from '../repositories/courses.repository.js';
import type { CourseRow } from '../types.js';

export class CoursesService {
  constructor(private readonly courseRepo: CourseRepository) {}

  getAll(): Promise<CourseRow[]> {
    return this.courseRepo.getAll();
  }

  getById(id: number): Promise<CourseRow | null> {
    return this.courseRepo.getById(id);
  }

  create(title: string): Promise<CourseRow> {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error('Course title cannot be empty');
    }
    return this.courseRepo.create(trimmed);
  }

  update(id: number, title: string): Promise<CourseRow | null> {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error('Course title cannot be empty');
    }
    return this.courseRepo.update(id, trimmed);
  }

  delete(id: number): Promise<boolean> {
    return this.courseRepo.delete(id);
  }
}