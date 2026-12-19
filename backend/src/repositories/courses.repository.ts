import type { Pool } from 'pg';
import type { CourseRow } from '../types.js';

export class CourseRepository {
    constructor(private readonly db: Pool) {}

    async getAll(): Promise<CourseRow[]> {
        const result = await this.db.query<CourseRow>(`
            SELECT id, title, created_at FROM courses ORDER BY created_at DESC;
        `);

        return result.rows;
    }

    async getById(id: number): Promise<CourseRow | null> {
        const result = await this.db.query<CourseRow>(`
            SELECT id, title, created_at FROM courses WHERE id = $1;
        `, [id]);

        return result.rows[0] ?? null;
    }

    async create(title: string): Promise<CourseRow> {
        const result = await this.db.query<CourseRow>(`
            INSERT INTO courses (title)  VALUES ($1) RETURNING id, title, created_at;  
        `, [title])

        if (!result.rows[0]) throw new Error('Creation error');
        return result.rows[0];
    }

    async update(id: number, title: string): Promise<CourseRow | null> {
        const result = await this.db.query<CourseRow>(`
            UPDATE courses SET title = $1 WHERE id = $2 RETURNING id, title, created_at;   
        `, [title, id]);

        return result.rows[0] ?? null;
    }

    async delete(id: number): Promise<boolean> {
         const result = await this.db.query(`
            DELETE FROM courses WHERE id = $1;   
        `, [id]);
        
        return((result.rowCount ?? 0) > 0);
    }
}