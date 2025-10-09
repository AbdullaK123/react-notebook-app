import { db } from "@/db"
import { notes } from "@/db/schema";
import {eq, sql} from "drizzle-orm";
import {NewNote, UpdateNote, Note} from "@/db/schema";
import {NoteItemProps} from "@/src/lib/types/props";

type NoteItemServerProps = Omit<NoteItemProps, 'onSelectAction' | 'selected' | 'isMenuOpen' | 'onMenuOpen' | 'onMenuClose' | 'menuPosition'>

export async function getNoteItemProps(notebookId: number): Promise<NoteItemServerProps[]> {
    const label = `DB getNoteItemProps notebookId=${notebookId}`;
    console.time(label);
    console.log('Fetching note items for notebookId:', notebookId);
    const fetchedNoteItems = await db
        .select({
            id: notes.id,
            notebookId: notes.notebook_id,
            title: notes.title,
            wordCount: sql<number>`CASE 
                WHEN LENGTH(TRIM(${notes.content})) = 0 THEN 0 
                ELSE LENGTH(${notes.content}) - LENGTH(REPLACE(${notes.content}, ' ', '')) + 1 
            END`,
        })
        .from(notes)
        .where(eq(notes.notebook_id, notebookId))
    console.timeEnd(label);
    return fetchedNoteItems;
}

export async function getNotes(notebookId: number): Promise<Note[]> {
    const label = `DB getNotes notebookId=${notebookId}`;
    console.time(label);
    console.log('[DB] Selecting notes by notebookId', { notebookId });
    const fetchedNotes = await db.select().from(notes).where(eq(notes.notebook_id, notebookId));
    console.log('[DB] getNotes result count', fetchedNotes?.length ?? 0);
    console.timeEnd(label);
    return fetchedNotes;
}

export async function getNoteByTitle(title: string): Promise<Note | undefined> {
    const label = `DB getNoteByTitle title=${title}`;
    console.time(label);
    console.log('[DB] Selecting note by title', { title });
    const [note] = await db.select().from(notes).where(eq(notes.title, title));
    console.log('[DB] getNoteByTitle found', Boolean(note));
    console.timeEnd(label);
    return note;
}

export async function getNoteById(id: number): Promise<Note | undefined> {
    const label = `DB getNoteById id=${id}`;
    console.time(label);
    console.log('[DB] Selecting note by id', { id });
    const [note] = await db.select().from(notes).where(eq(notes.id, id));
    console.log('[DB] getNoteById found', Boolean(note));
    console.timeEnd(label);
    return note;
}

export async function createNote(newNote: NewNote): Promise<Note> {
    const label = `DB createNote`;
    console.time(label);
    console.log('[DB] Inserting note', { values: newNote });
    const [note] = await db.insert(notes).values(newNote).returning() as Note[];
    console.log('[DB] createNote inserted id', note?.id);
    console.timeEnd(label);
    return note;
}

export async function deleteNote(id: number): Promise<void> {
    const label = `DB deleteNote id=${id}`;
    console.time(label);
    console.log('[DB] Deleting note by id', { id });
    await db.delete(notes).where(eq(notes.id, id));
    console.log('[DB] deleteNote done');
    console.timeEnd(label);
}

export async function updateNote(id: number, newNote: UpdateNote): Promise<Note> {
    const label = `DB updateNote id=${id}`;
    console.time(label);
    console.log('[DB] Updating note', { id, values: newNote });
    const [note] = await db.update(notes).set(newNote).where(eq(notes.id, id)).returning() as Note[];
    console.log('[DB] updateNote updated id', note?.id);
    console.timeEnd(label);
    return note;
}