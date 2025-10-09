// drizzle.config.ts
import { defineConfig } from "drizzle-kit";

const DB_SCHEMA_PATH = "./db/schema.ts";
const DB_FILE_PATH = "./db.sqlite";
const MIGRATIONS_OUTPUT_DIR = "./drizzle";

export default defineConfig({
    schema: DB_SCHEMA_PATH,
    out: MIGRATIONS_OUTPUT_DIR,
    dialect: "sqlite",
    dbCredentials: {
        // For SQLite you can use a filename like "db.sqlite"
        // (Docs also show ":memory:" or "file:sqlite.db" if you're on libsql/turso.)
        url: DB_FILE_PATH,
    },
});

// (Optional) named exports if you want to reuse these elsewhere:
export { DB_FILE_PATH, MIGRATIONS_OUTPUT_DIR };
