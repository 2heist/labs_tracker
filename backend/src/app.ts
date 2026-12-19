import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import { pool } from './db/index.js';

import { CourseRepository } from './repositories/courses.repository.js';
import { StepsRepository } from './repositories/steps.repository.js';
import { ReviewsRepository } from './repositories/reviews.repositorie.js';

import { CoursesService } from './services/courses.service.js';
import { StepsService } from './services/steps.service.js';
import { ReviewsService } from './services/reviews.service.js';

import { CoursesController } from './controllers/courses.controller.js';
import { StepsController } from './controllers/steps.controller.js';
import { ReviewsController } from './controllers/reviews.controller.js';

import { createCoursesRouter } from './routes/courses.routes.js';
import { createStepsRouter } from './routes/steps.routes.js';
import { createReviewsRouter } from './routes/reviews.routes.js';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  const courseRepo = new CourseRepository(pool);
  const stepsRepo = new StepsRepository(pool);
  const reviewsRepo = new ReviewsRepository(pool);

  const coursesService = new CoursesService(courseRepo);
  const stepsService = new StepsService(stepsRepo, reviewsRepo);
  const reviewsService = new ReviewsService(reviewsRepo);

  const coursesController = new CoursesController(coursesService);
  const stepsController = new StepsController(stepsService);
  const reviewsController = new ReviewsController(reviewsService);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/courses', createCoursesRouter(coursesController, stepsController));
  app.use('/api/steps', createStepsRouter(stepsController, reviewsController));
  app.use('/api/reviews', createReviewsRouter(reviewsController));

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}