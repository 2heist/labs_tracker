import type { StepsRepository } from '../repositories/steps.repository.js';
import type { ReviewsRepository } from '../repositories/reviews.repositorie.js';
import type { StepRow, UpdateStepDto } from '../types.js';
import { getReviewDates } from '../utils/spaced-repetition.js';

export class StepsService {
  constructor(
    private readonly stepsRepo: StepsRepository,
    private readonly reviewsRepo: ReviewsRepository,
  ) {}

  getAllByCourseId(courseId: number): Promise<StepRow[]> {
    return this.stepsRepo.getAllByCourseId(courseId);
  }

  getById(id: number): Promise<StepRow | null> {
    return this.stepsRepo.getById(id);
  }

  create(data: {
    course_id: number;
    title: string;
    note?: string | undefined;
    resource_url?: string | undefined;
    position?: number | undefined;
  }): Promise<StepRow> {
    const trimmedTitle = data.title.trim();
    if (!trimmedTitle) {
      throw new Error('Step title cannot be empty');
    }
    return this.stepsRepo.create({
      ...data,
      title: trimmedTitle,
    });
  }

  update(id: number, data: UpdateStepDto): Promise<StepRow | null> {
    return this.stepsRepo.update(id, data);
  }

  async toggleComplete(id: number, isCompleted: boolean): Promise<StepRow | null> {
    const updatedStep = await this.stepsRepo.toggleComplete(id, isCompleted);
    if (!updatedStep) return null;

    if (isCompleted) {
      const reviewItems = getReviewDates(new Date()).map((item) => ({
        step_id: id,
        ...item,
      }));
      await this.reviewsRepo.createMany(reviewItems);
    } else {
      await this.reviewsRepo.deleteByStepId(id);
    }

    return updatedStep;
  }

  delete(id: number): Promise<boolean> {
    return this.stepsRepo.delete(id);
  }
}