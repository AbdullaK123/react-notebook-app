import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import {InferInsertModel, InferSelectModel, relations, sql} from 'drizzle-orm';

export const notebooks = sqliteTable('notebooks', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('name').notNull(),
    description: text('description'),
    created_at: text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
    updated_at: text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
})

export const notes = sqliteTable('notes', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    notebook_id: integer('notebook_id').references(() => notebooks.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    content: text('content').notNull(),
    created_at: text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
    updated_at: text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
})

export const notebookRelations = relations(notebooks, ({ many }) => ({
    notes: many(notes),
}))

export const noteRelations = relations(notes, ({ one }) => ({
    notebook: one(notebooks, {
        fields: [notes.notebook_id],
        references: [notebooks.id],
    }),
}))

export type Note = InferSelectModel<typeof notes>;
export type Notebook = InferSelectModel<typeof notebooks>;
export type NewNote = InferInsertModel<typeof notes>;
export type NewNotebook = InferInsertModel<typeof notebooks>;
export type UpdateNote = Partial<InferInsertModel<typeof notes>>;
export type UpdateNotebook = Partial<InferInsertModel<typeof notebooks>>;