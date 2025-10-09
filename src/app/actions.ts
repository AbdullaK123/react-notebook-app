'use server'
import * as noteService from "@/src/lib/services/note-service"
import * as notebookService from "@/src/lib/services/notebook-service"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import {createNotebookSchema, updateNotebookSchema} from "@/src/zod_schemas/notebooks";
import {createNoteSchema, updateNoteSchema} from "@/src/zod_schemas/notes";
import {NewNote, UpdateNote, NewNotebook, UpdateNotebook, Note} from "@/db/schema";

/**
 * Wrapper function for server actions that handles logging and profiling
 */
async function withLoggingAndProfiling<T>(
    actionName: string,
    params: Record<string, unknown>,
    fn: () => Promise<T>
): Promise<T> {
    const label = `Action ${actionName}`;
    console.time(label);
    console.log(`[Action] ${actionName} received`, params);
    
    try {
        const result = await fn();
        console.timeEnd(label);
        return result;
    } catch (error) {
        console.error(`[Action] ${actionName} error`, error);
        console.timeEnd(label);
        throw error;
    }
}


export async function createNotebook(formData: FormData) {
    return withLoggingAndProfiling(
        'createNotebook',
        { name: formData.get('title'), description: formData.get('description') },
        async () => {
            const fetchedNotebook = await notebookService.getNotebookByTitle(formData.get('title') as string)
            if (fetchedNotebook) {
                console.warn('[Action] createNotebook notebook already exists', { name: formData.get('title') });
                return {
                    error: 'Notebook already exists',
                }
            }
            const parsed = createNotebookSchema.safeParse({
                name: formData.get('name'),
                description: formData.get('description'),
            })
            if (!parsed.success) {
                console.warn('[Action] createNotebook validation failed', parsed.error.flatten().fieldErrors);
                return {
                    error: parsed.error.flatten().fieldErrors,
                }
            }
            const { name, description } = parsed.data
            const newNotebook: NewNotebook = {
                title: name,
                description: description,
            }
            console.log('[Action] createNotebook calling service.createNotebook', { name, description });
            const notebook = await notebookService.createNotebook(newNotebook)
            console.log('[Action] createNotebook success, redirecting', { id: notebook.id });
            revalidatePath('/')
            redirect(`/notebooks/${notebook.id}`)
            return { notebook }
        }
    )
}

export async function updateNotebook(id: number, formData: FormData) {
    return withLoggingAndProfiling(
        `updateNotebook id=${id}`,
        { id, name: formData.get('name'), description: formData.get('description') },
        async () => {
            const parsed = updateNotebookSchema.safeParse({
                name: formData.get('name'),
                description: formData.get('description'),
            })
            if (!parsed.success) {
                console.warn('[Action] updateNotebook validation failed', parsed.error.flatten().fieldErrors);
                return {
                    error: parsed.error.flatten().fieldErrors,
                }
            }
            const updatedNotebook: UpdateNotebook = {}
            if (parsed.data.name !== undefined) {
                updatedNotebook.title = parsed.data.name
            }
            if (parsed.data.description !== undefined) {
                updatedNotebook.description = parsed.data.description
            }
            console.log('[Action] updateNotebook calling service.updateNotebook', { id, values: updatedNotebook });
            await notebookService.updateNotebook(id, updatedNotebook)
            revalidatePath('/')
            revalidatePath(`/notebooks/${id}`)
            return { notebook: updatedNotebook }
        }
    )
}

export async function deleteNotebook(id: number) {
    return withLoggingAndProfiling(
        `deleteNotebook id=${id}`,
        { id },
        async () => {
            console.log('[Action] deleteNotebook calling service.deleteNotebook', { id });
            await notebookService.deleteNotebook(id)
            revalidatePath('/')
        }
    )
}

export async function createNote(formData: FormData) {
    return withLoggingAndProfiling(
        'createNote',
        { title: formData.get('title') },
        async () => {
            const fetchedNote = await noteService.getNoteByTitle(formData.get('title') as string)
            if (fetchedNote) {
                console.warn('[Action] createNote note already exists', { title: formData.get('title') });
                return {
                    error: 'Note already exists',
                }
            }
            const parsed = createNoteSchema.safeParse({
                title: formData.get('title'),
                content: formData.get('content'),
                notebook_id: parseInt(formData.get('notebook_id') as string),
            })
            if (!parsed.success) {
                console.warn('[Action] createNote validation failed', parsed.error.flatten().fieldErrors);
                return {
                    error: parsed.error.flatten().fieldErrors,
                }
            }
            const newNote: NewNote = {
                title: parsed.data.title,
                content: parsed.data.content,
                notebook_id: parsed.data.notebook_id,
            }
            console.log('[Action] createNote calling service.createNote', { values: newNote });
            const note = await noteService.createNote(newNote)
            revalidatePath(`/notebooks/${note.notebook_id}`)
            revalidatePath('/')
            console.log('[Action] createNote success', { id: note.id, notebook_id: note.notebook_id });
            return { note }
        }
    )
}

export async function updateNote(id: number, formData: FormData) {
    return withLoggingAndProfiling(
        `updateNote id=${id}`,
        { id, title: formData.get('title'), content: formData.get('content') },
        async () => {
            const fetchedNote  = await noteService.getNoteById(id);
            if (!fetchedNote) {
                console.warn('[Action] updateNote note not found', { id });
                return {
                    error: 'Note not found',
                }
            }

            const title = formData.get('title');
            const content = formData.get('content');
            const notebook_id = formData.get('notebook_id');

            const parsed = updateNoteSchema.safeParse({
                title: title || undefined,
                content: content || undefined,
                notebook_id: notebook_id ? parseInt(notebook_id as string) : undefined,
            })
            if (!parsed.success) {
                console.warn('[Action] updateNote validation failed', parsed.error.flatten().fieldErrors);
                return {
                    error: parsed.error.flatten().fieldErrors,
                }
            }

            const updatedNote: UpdateNote = {}
            if (parsed.data.title !== undefined) {
                updatedNote.title = parsed.data.title
            }
            if (parsed.data.content !== undefined) {
                updatedNote.content = parsed.data.content
            }
            if (parsed.data.notebook_id !== undefined) {
                updatedNote.notebook_id = parsed.data.notebook_id
            }

            console.log('[Action] updateNote calling service.updateNote', { id, values: updatedNote });
            const note: Note = await noteService.updateNote(id, updatedNote)
            // Update notebook's updated_at timestamp
            await notebookService.updateNotebook(note.notebook_id!, { updated_at: new Date().toISOString() })
            revalidatePath(`/notebooks/${note.notebook_id}`)
            revalidatePath('/')
            return { note: updatedNote }
        }
    )
}

export async function deleteNote(id: number) {
    return withLoggingAndProfiling(
        `deleteNote id=${id}`,
        { id },
        async () => {
            console.log('[Action] deleteNote calling service.deleteNote', { id });
            const fetchedNote = await noteService.getNoteById(id);
            if (!fetchedNote) {
                console.warn('[Action] deleteNote note not found', { id });
                return {
                    error: 'Note not found',
                }
            }
            const notebookId = fetchedNote.notebook_id
            await noteService.deleteNote(id)
            // Update notebook's updated_at timestamp
            await notebookService.updateNotebook(notebookId!, { updated_at: new Date().toISOString() })
            revalidatePath(`/notebooks/${notebookId}`)
            revalidatePath('/')
            console.log('[Action] deleteNote success', { id, notebook_id: notebookId });
        }
    )
}

export async function getNoteById(id: number) {
    return withLoggingAndProfiling(
        `getNoteById id=${id}`,
        { id },
        async () => {
            console.log('[Action] getNoteById calling service.getNoteById', { id });
            const note = await noteService.getNoteById(id);
            return note;
        }
    )
}
