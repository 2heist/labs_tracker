import type { Request, Response, NextFunction } from 'express';
import type { StepsService } from '../services/steps.service.js';
import type { UpdateStepDto } from '../types.js';

export class StepsController {
  constructor(private readonly stepsService: StepsService) {}

  getAllByCourseId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const courseId = Number(req.params.courseId);
      if (!Number.isInteger(courseId) || courseId <= 0) {
        res.status(400).json({ error: 'Invalid courseId' });
        return;
      }

      const steps = await this.stepsService.getAllByCourseId(courseId);
      res.json(steps);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid step id' });
        return;
      }

      const step = await this.stepsService.getById(id);
      if (!step) {
        res.status(404).json({ error: 'Step not found' });
        return;
      }

      res.json(step);
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const course_id = Number(req.params.courseId);
      if (!Number.isInteger(course_id) || course_id <= 0) {
        res.status(400).json({ error: 'Invalid courseId' });
        return;
      }

      const { title, note, resource_url, position } = req.body as {
        title?: string;
        note?: string;
        resource_url?: string;
        position?: number;
      };

      if (!title || typeof title !== 'string' || !title.trim()) {
        res.status(400).json({ error: 'Title is required' });
        return;
      }

      const step = await this.stepsService.create({
        course_id,
        title,
        note,
        resource_url,
        position,
      });
      res.status(201).json(step);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid step id' });
        return;
      }

      const updated = await this.stepsService.update(id, req.body as UpdateStepDto);
      if (!updated) {
        res.status(404).json({ error: 'Step not found' });
        return;
      }

      res.json(updated);
    } catch (err) {
      next(err);
    }
  };

  toggleComplete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid step id' });
        return;
      }

      const { isCompleted } = req.body as { isCompleted?: boolean };
      if (typeof isCompleted !== 'boolean') {
        res.status(400).json({ error: 'isCompleted must be a boolean' });
        return;
      }

      const updated = await this.stepsService.toggleComplete(id, isCompleted);
      if (!updated) {
        res.status(404).json({ error: 'Step not found' });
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
        res.status(400).json({ error: 'Invalid step id' });
        return;
      }

      const deleted = await this.stepsService.delete(id);
      if (!deleted) {
        res.status(404).json({ error: 'Step not found' });
        return;
      }

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}