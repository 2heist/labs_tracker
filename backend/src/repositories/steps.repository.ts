import type { Pool } from 'pg';
import type { StepRow, UpdateStepDto } from '../types.js';

export class StepsRepository {
    constructor(private readonly db: Pool) {}

    async getAllByCourseId(courseId: number): Promise<StepRow[]> {
        const result = await this.db.query<StepRow>(`
            SELECT id, course_id, title, note, resource_url, completed_at, position, created_at 
            FROM steps WHERE course_id = $1 ORDER BY position ASC, id ASC;
        `, [courseId]);

        return result.rows;
    }

    async getById(id: number): Promise<StepRow | null> {
        const result = await this.db.query<StepRow>(`
            SELECT id, course_id, title, note, resource_url, completed_at, position, created_at  
            FROM steps WHERE id = $1;
        `, [id]);

        return result.rows[0] ?? null;
    }

    async create(data: {course_id: number; title: string; note?: string | undefined; resource_url?: string | undefined; position?: number | undefined}): Promise<StepRow> {
        const result = await this.db.query<StepRow>(`
            INSERT INTO steps (course_id, title, note, resource_url, position)  
            VALUES ($1, $2, $3, $4, $5) RETURNING id, course_id, title, note, resource_url, completed_at, position, created_at
        `, [data.course_id, data.title, data.note ?? null, data.resource_url ?? null, data.position ?? 0]);

        if (!result.rows[0]) throw new Error('Creation error');
        return result.rows[0]; 
    }

    async update(id: number, data: UpdateStepDto): Promise<StepRow | null> {
    const result = await this.db.query<StepRow>(`
      UPDATE steps 
      SET 
        title = COALESCE($1, title),
        note = COALESCE($2, note),
        resource_url = COALESCE($3, resource_url),
        position = COALESCE($4, position)
      WHERE id = $5 
      RETURNING id, course_id, title, note, resource_url, completed_at, position, created_at;
      `,[data.title ?? null, data.note ?? null, data.resource_url ?? null, data.position ?? null, id]);
    
      return result.rows[0] ?? null;
  }

  async toggleComplete(id: number, isCompleted: boolean): Promise<StepRow | null> {
    const result = await this.db.query<StepRow>(`
      UPDATE steps 
      SET completed_at = CASE WHEN $1 THEN now() ELSE NULL END
      WHERE id = $2 
      RETURNING id, course_id, title, note, resource_url, completed_at, position, created_at;
      `, [isCompleted, id]);
    
    return result.rows[0] ?? null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.db.query(`
      DELETE FROM steps WHERE id = $1;
      `,[id]);

    return (result.rowCount ?? 0) > 0;
  }
}
