import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';

const sqlite = new Database('./db.sqlite');
export const db = drizzle(sqlite, { schema });

export const migrateDb = async () => {
    await migrate(db, { migrationsFolder: './migrations' });
};