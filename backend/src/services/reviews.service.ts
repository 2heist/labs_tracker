import type { ReviewsRepository } from '../repositories/reviews.repositorie.js';
import type { ReviewRow } from '../types.js';

export class ReviewsService {
  constructor(private readonly reviewsRepo: ReviewsRepository) {}

  getByStepId(stepId: number): Promise<ReviewRow[]> {
    return this.reviewsRepo.getAllByStepId(stepId);
  }

  getDue(date?: string): Promise<ReviewRow[]> {
    return this.reviewsRepo.getDue(date);
  }

  markDone(id: number, done: boolean = true): Promise<ReviewRow | null> {
    return this.reviewsRepo.markDone(id, done);
  }
}