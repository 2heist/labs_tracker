import { z } from 'zod';

export const createCourseSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
});

export const updateCourseSchema = z.object({
  title: z.string().trim().min(1, 'Title cannot be empty').max(200),
});

export const createStepSchema = z.object({
  title: z.string().trim().min(1, 'Step title is required').max(200),
  note: z.string().trim().max(2000).optional(),
  resource_url: z.string().trim().url('Invalid URL').optional(),
  position: z.number().int().min(0).optional(),
});

export const updateStepSchema = z.object({
  title: z.string().trim().min(1, 'Step title cannot be empty').max(200).optional(),
  note: z.string().trim().max(2000).nullable().optional(),
  resource_url: z.string().trim().url('Invalid URL').nullable().optional(),
  position: z.number().int().min(0).optional(),
});

export const toggleStepSchema = z.object({
  isCompleted: z.boolean(),
});

export const markReviewDoneSchema = z.object({
  done: z.boolean().default(true),
});