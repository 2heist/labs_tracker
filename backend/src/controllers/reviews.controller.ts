import type { Request, Response, NextFunction } from 'express';
import type { ReviewsService } from '../services/reviews.service.js';

export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  getByStepId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const stepId = Number(req.params.stepId);
      if (!Number.isInteger(stepId) || stepId <= 0) {
        res.status(400).json({ error: 'Invalid stepId' });
        return;
      }

      const reviews = await this.reviewsService.getByStepId(stepId);
      res.json(reviews);
    } catch (err) {
      next(err);
    }
  };

  getDue = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const date = typeof req.query.date === 'string' ? req.query.date : undefined;
      const reviews = await this.reviewsService.getDue(date);
      res.json(reviews);
    } catch (err) {
      next(err);
    }
  };

  markDone = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid review id' });
        return;
      }

      const { done } = req.body as { done?: boolean };
      const updated = await this.reviewsService.markDone(id, done ?? true);
      if (!updated) {
        res.status(404).json({ error: 'Review not found' });
        return;
      }

      res.json(updated);
    } catch (err) {
      next(err);
    }
  };
}