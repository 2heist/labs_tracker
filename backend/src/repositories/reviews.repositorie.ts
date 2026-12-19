import type { Pool } from 'pg';
import type { ReviewRow } from '../types.js';

export class ReviewsRepository {
  constructor(private readonly db: Pool) {}

  async getAllByStepId(stepId: number): Promise<ReviewRow[]> {
    const result = await this.db.query<ReviewRow>(
      `
      SELECT id, step_id, interval_days, due_date, done
      FROM reviews
      WHERE step_id = $1
      ORDER BY interval_days ASC;
      `,
      [stepId],
    );

    return result.rows;
  }

  async getDue(date: string = new Date().toISOString().slice(0, 10)): Promise<ReviewRow[]> {
    const result = await this.db.query<ReviewRow>(
      `
      SELECT id, step_id, interval_days, due_date, done
      FROM reviews
      WHERE done = false AND due_date <= $1
      ORDER BY due_date ASC, id ASC;
      `,
      [date],
    );

    return result.rows;
  }

  async create(data: {
    step_id: number;
    interval_days: number;
    due_date: string;
  }): Promise<ReviewRow> {
    const result = await this.db.query<ReviewRow>(
      `
      INSERT INTO reviews (step_id, interval_days, due_date)
      VALUES ($1, $2, $3)
      ON CONFLICT (step_id, interval_days) DO NOTHING
      RETURNING id, step_id, interval_days, due_date, done;
      `,
      [data.step_id, data.interval_days, data.due_date],
    );

    if (!result.rows[0]) {
      throw new Error('Review creation error (possibly duplicate interval for this step)');
    }
    return result.rows[0];
  }

  async createMany(
    items: Array<{ step_id: number; interval_days: number; due_date: string }>,
  ): Promise<ReviewRow[]> {
    if (items.length === 0) return [];

    const stepIds = items.map((i) => i.step_id);
    const intervals = items.map((i) => i.interval_days);
    const dueDates = items.map((i) => i.due_date);

    const result = await this.db.query<ReviewRow>(
      `
      INSERT INTO reviews (step_id, interval_days, due_date)
      SELECT * FROM UNNEST($1::int[], $2::int[], $3::date[])
      ON CONFLICT (step_id, interval_days) DO NOTHING
      RETURNING id, step_id, interval_days, due_date, done;
      `,
      [stepIds, intervals, dueDates],
    );

    return result.rows;
  }

  async markDone(id: number, done: boolean = true): Promise<ReviewRow | null> {
    const result = await this.db.query<ReviewRow>(
      `
      UPDATE reviews
      SET done = $1
      WHERE id = $2
      RETURNING id, step_id, interval_days, due_date, done;
      `,
      [done, id],
    );

    return result.rows[0] ?? null;
  }

  async deleteByStepId(stepId: number): Promise<number> {
    const result = await this.db.query(
      `DELETE FROM reviews WHERE step_id = $1;`,
      [stepId],
    );

    return result.rowCount ?? 0;
  }
}