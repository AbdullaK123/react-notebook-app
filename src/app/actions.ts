'use server'
import * as noteService from "@/src/lib/services/note-service"
import * as notebookService from "@/src/lib/services/notebook-service"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import {createNotebookSchema, updateNotebookSchema} from "@/src/zod_schemas/notebooks";
import {createNoteSchema, updateNoteSchema} from "@/src/zod_schemas/notes";
import {NewNote, UpdateNote, NewNotebook, UpdateNotebook, Note} from "@/db/schema";


export async function createNotebook(formData: FormData) {
    const label = 'Action createNotebook';
    console.time(label);
    console.log('[Action] createNotebook received', { name: formData.get('title'), description: formData.get('description') });
    const fetchedNotebook = await notebookService.getNotebookByTitle(formData.get('title') as string)
    if (fetchedNotebook) {
        console.warn('[Action] createNotebook notebook already exists', { name: formData.get('title') });
        console.timeEnd(label);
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
        console.timeEnd(label);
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
    console.timeEnd(label);
    redirect(`/notebooks/${notebook.id}`)
    return { notebook }
}

export async function updateNotebook(id: number, formData: FormData) {
    const label = `Action updateNotebook id=${id}`;
    console.time(label);
    console.log('[Action] updateNotebook received', { id, name: formData.get('name'), description: formData.get('description') });
    const parsed = updateNotebookSchema.safeParse({
        name: formData.get('name'),
        description: formData.get('description'),
    })
    if (!parsed.success) {
        console.warn('[Action] updateNotebook validation failed', parsed.error.flatten().fieldErrors);
        console.timeEnd(label);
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
    console.timeEnd(label);
    return { notebook: updatedNotebook }
}

export async function deleteNotebook(id: number) {
    const label = `Action deleteNotebook id=${id}`;
    console.time(label);
    console.log('[Action] deleteNotebook calling service.deleteNotebook', { id });
    await notebookService.deleteNotebook(id)
    revalidatePath('/')
    console.timeEnd(label);
}

export async function createNote(formData: FormData) {
    const label = 'Action createNote';
    console.time(label);
    console.log('[Action] createNote received', { title: formData.get('title') });
    const fetchedNote = await noteService.getNoteByTitle(formData.get('title') as string)
    if (fetchedNote) {
        console.warn('[Action] createNote note already exists', { title: formData.get('title') });
        console.timeEnd(label);
        return {
            error: 'Note already exists',
        }
    }
    const parsed = createNoteSchema.safeParse({
        title: formData.get('title'),
        content: formData.get('content'),
        notebook_id: formData.get('notebook_id'),
    })
    if (!parsed.success) {
        console.warn('[Action] createNote validation failed', parsed.error.flatten().fieldErrors);
        console.timeEnd(label);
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
    console.timeEnd(label);
    return { note }
}

export async function updateNote(id: number, formData: FormData) {
    const label = `Action updateNote id=${id}`;
    console.time(label);
    console.log('[Action] updateNote received', { id, title: formData.get('title'), content: formData.get('content') });
    const fetchedNote  = await noteService.getNoteById(id);
    if (!fetchedNote) {
        console.warn('[Action] updateNote note not found', { id });
        console.timeEnd(label);
        return {
            error: 'Note not found',
        }
    }

    const title = formData.get('title');
    const content = formData.get('content');
    const notebook_id = formData.get('notebook_id');

    const parsed = updateNoteSchema.safeParse({
        title: title,
        content: content,
        notebook_id: notebook_id ? parseInt(notebook_id as string) : undefined,
    })
    if (!parsed.success) {
        console.warn('[Action] updateNote validation failed', parsed.error.flatten().fieldErrors);
        console.timeEnd(label);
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
    await notebookService.updateNotebook(note.notebook_id!, {})
    revalidatePath(`/notebooks/${note.notebook_id}`)
    revalidatePath('/')
    console.timeEnd(label);
    return { note: updatedNote }
}

export async function deleteNote(id: number) {
    const label = `Action deleteNote id=${id}`;
    console.time(label);
    console.log('[Action] deleteNote calling service.deleteNote', { id });
    const fetchedNote = await noteService.getNoteById(id);
    if (!fetchedNote) {
        console.warn('[Action] deleteNote note not found', { id });
        console.timeEnd(label);
        return {
            error: 'Note not found',
        }
    }
    const notebookId = fetchedNote.notebook_id
    await noteService.deleteNote(id)
    await notebookService.updateNotebook(notebookId!, {})
    revalidatePath(`/notebooks/${notebookId}`)
    revalidatePath('/')
    console.log('[Action] deleteNote success', { id, notebook_id: notebookId });
    console.timeEnd(label);
}

export async function getNoteById(id: number) {
    const label = `Action getNoteById id=${id}`;
    console.time(label);
    console.log('[Action] getNoteById calling service.getNoteById', { id });
    const note = await noteService.getNoteById(id);
    console.timeEnd(label);
    return note;
}
