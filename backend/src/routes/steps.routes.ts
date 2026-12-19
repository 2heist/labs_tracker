import { Router } from 'express';
import type { StepsController } from '../controllers/steps.controller.js';
import type { ReviewsController } from '../controllers/reviews.controller.js';
import { validateBody } from '../middleware/validate.js';
import { updateStepSchema, toggleStepSchema } from '../validation/schemas.js';

export function createStepsRouter(
  stepsController: StepsController,
  reviewsController: ReviewsController,
): Router {
  const router = Router();

  router.get('/:id', stepsController.getById);
  router.patch('/:id', validateBody(updateStepSchema), stepsController.update);
  router.patch('/:id/toggle', validateBody(toggleStepSchema), stepsController.toggleComplete);
  router.delete('/:id', stepsController.delete);
  router.get('/:stepId/reviews', reviewsController.getByStepId);

  return router;
}