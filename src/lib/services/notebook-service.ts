import { db } from "@/db"
import {notebooks, notes} from "@/db/schema";
import {Notebook, NewNotebook, UpdateNotebook} from "@/db/schema";
import {count, eq, max, sql, sum} from "drizzle-orm";
import {NotebookCardProps} from "@/src/lib/types/props";

export async function getNotebookCardProps(): Promise<Omit<NotebookCardProps, 'onSelectAction' | 'onShowDeleteDialogAction'>[]> {
    const notebooks = await getNotebooks();

    const propsPromises = notebooks.map(async (notebook) => {
        const stats = await getNotebookStats(notebook.id);
        return {
            id: notebook.id,
            title: notebook.title,
            description: notebook.description || '',
            numberOfNotes: stats.noteCount,
            wordCount: stats.totalWords,
            lastUpdated: stats.lastUpdated || new Date().toISOString(),
        };
    });

    return await Promise.all(propsPromises);
}


export async function getNotebooks(): Promise<Notebook[]> {
    const label = 'DB getNotebooks';
    console.time(label);
    console.log('[DB] Selecting all notebooks');
    const fetchedNotebooks = await db.select().from(notebooks);
    console.log('[DB] getNotebooks result count', fetchedNotebooks?.length ?? 0);
    console.timeEnd(label);
    return fetchedNotebooks;
}

export async function getNotebookStats(notebookId: number) {
    const label = `DB getNotebookStats id=${notebookId}`;
    console.time(label);
    console.log('[DB] Selecting notebook stats', { notebookId });

    const result = await db
        .select({
            totalWords: sql<number>`SUM(LENGTH(${notes.content}) - LENGTH(REPLACE(${notes.content}, ' ', '')) + 1)`,
            noteCount: count(),
            lastUpdated: max(notes.updated_at),
        })
        .from(notes)
        .where(eq(notes.notebook_id, notebookId));

    const stats = {
        totalWords: Number(result[0]?.totalWords ?? 0),
        noteCount: Number(result[0]?.noteCount ?? 0),
        lastUpdated: result[0]?.lastUpdated ?? null,
    };

    console.log('[DB] getNotebookStats result', stats);
    console.timeEnd(label);
    return stats;
}

export async function getNotebookByTitle(title: string): Promise<Notebook | undefined> {
    const label = `DB getNotebookByTitle title=${title}`;
    console.time(label);
    console.log('[DB] Selecting notebook by title', { title });
    const [notebook] = await db.select().from(notebooks).where(eq(notebooks.title, title));
    console.log('[DB] getNotebookByTitle found', Boolean(notebook));
    console.timeEnd(label);
    return notebook;
}

export async function getNotebookById(id: number): Promise<Notebook | undefined> {
    const label = `DB getNotebookById id=${id}`;
    console.time(label);
    console.log('[DB] Selecting notebook by id', { id });
    const [notebook] = await db.select().from(notebooks).where(eq(notebooks.id, id));
    console.log('[DB] getNotebookById found', Boolean(notebook));
    console.timeEnd(label);
    return notebook;
}

export async function createNotebook(newNotebook: NewNotebook): Promise<Notebook> {
    const label = 'DB createNotebook';
    console.time(label);
    console.log('[DB] Inserting notebook', { values: newNotebook });
    const [notebook] = await db.insert(notebooks).values(newNotebook).returning() as Notebook[];
    console.log('[DB] createNotebook inserted id', notebook?.id);
    console.timeEnd(label);
    return notebook;
}

export async function deleteNotebook(id: number): Promise<void> {
    const label = `DB deleteNotebook id=${id}`;
    console.time(label);
    console.log('[DB] Deleting notebook by id', { id });
    await db.delete(notebooks).where(eq(notebooks.id, id));
    console.log('[DB] deleteNotebook done');
    console.timeEnd(label);
}

export async function updateNotebook(id: number, newNotebook: UpdateNotebook): Promise<Notebook> {
    const label = `DB updateNotebook id=${id}`;
    console.time(label);
    console.log('[DB] Updating notebook', { id, values: newNotebook });
    const [notebook] = await db.update(notebooks).set(newNotebook).where(eq(notebooks.id, id)).returning() as Notebook[];
    console.log('[DB] updateNotebook updated id', notebook?.id);
    console.timeEnd(label);
    return notebook;
}

