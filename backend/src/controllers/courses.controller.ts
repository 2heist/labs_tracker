import type { Request, Response, NextFunction } from 'express';
import type { CoursesService } from '../services/courses.service.js';

export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  getAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const courses = await this.coursesService.getAll();
      res.json(courses);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid course id' });
        return;
      }

      const course = await this.coursesService.getById(id);
      if (!course) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }

      res.json(course);
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { title } = req.body as { title?: string };
      if (!title || typeof title !== 'string' || !title.trim()) {
        res.status(400).json({ error: 'Title is required' });
        return;
      }

      const course = await this.coursesService.create(title);
      res.status(201).json(course);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid course id' });
        return;
      }

      const { title } = req.body as { title?: string };
      if (!title || typeof title !== 'string' || !title.trim()) {
        res.status(400).json({ error: 'Title is required' });
        return;
      }

      const updated = await this.coursesService.update(id, title);
      if (!updated) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }

      res.json(updated);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid course id' });
        return;
      }

      const deleted = await this.coursesService.delete(id);
      if (!deleted) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}