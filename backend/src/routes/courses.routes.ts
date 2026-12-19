import { Router } from 'express';
import type { CoursesController } from '../controllers/courses.controller.js';
import type { StepsController } from '../controllers/steps.controller.js';
import { validateBody } from '../middleware/validate.js';
import {
  createCourseSchema,
  updateCourseSchema,
  createStepSchema,
} from '../validation/schemas.js';

export function createCoursesRouter(
  coursesController: CoursesController,
  stepsController: StepsController,
): Router {
  const router = Router();

  router.get('/', coursesController.getAll);
  router.get('/:id', coursesController.getById);
  router.post('/', validateBody(createCourseSchema), coursesController.create);
  router.patch('/:id', validateBody(updateCourseSchema), coursesController.update);
  router.delete('/:id', coursesController.delete);
  router.get('/:courseId/steps', stepsController.getAllByCourseId);
  router.post('/:courseId/steps', validateBody(createStepSchema), stepsController.create);

  return router;
}