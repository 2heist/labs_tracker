import { Router } from 'express';
import type { ReviewsController } from '../controllers/reviews.controller.js';
import { validateBody } from '../middleware/validate.js';
import { markReviewDoneSchema } from '../validation/schemas.js';

export function createReviewsRouter(reviewsController: ReviewsController): Router {
  const router = Router();

  router.get('/due', reviewsController.getDue);
  router.patch('/:id/done', validateBody(markReviewDoneSchema), reviewsController.markDone);

  return router;
}