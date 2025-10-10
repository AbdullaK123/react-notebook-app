'use client'
import { NoteEditorProps } from "@/src/lib/types/props";
import { updateNote } from "@/src/app/actions";
import {useCallback, useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import RichNoteEditor from "@/src/components/RichNoteEditor";
import { countWordsFromHtml } from "@/src/lib/utils/text-utils";

export default function NoteEditor({
    noteId,
    notebookId,
    title,
    content,
    onSaveAction,
}: NoteEditorProps) {

    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false)
    const [displayedContent, setDisplayedContent] = useState(content)
    const [error, setError] = useState<string | null>(null)

    // Sync content when switching notes
    useEffect(() => {
        setDisplayedContent(content)
        setError(null) // Clear error when switching notes
    }, [content, noteId])

    const handleSave = useCallback (async () => {
        if (displayedContent.trim() === content) {
            return;
        }
        try {
            setIsSaving(true)
            setError(null)
            const formData = new FormData();
            const trimmedContent = displayedContent.trim();
            formData.append('content', trimmedContent);
            formData.append('title', title);
            formData.append('notebook_id', notebookId.toString());
            const result = await updateNote(noteId, formData);
            if (result?.error) {
                setError(typeof result.error === 'string' ? result.error : 'Failed to save note');
                setIsSaving(false)
                return;
            }
            onSaveAction(title, trimmedContent)
            setIsSaving(false)
            router.refresh();
        } catch (err) {
            console.error('Error saving note:', err);
            setError('An unexpected error occurred while saving the note');
            setIsSaving(false)
        }
    }, [noteId, notebookId, title, content, displayedContent, onSaveAction, router])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                handleSave();
            }
        }
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        }
    }, [handleSave])


    return (
        <div className="flex flex-1 flex-col gap-4 p-8 h-screen">
            <h1 className="text-2xl font-bold">{title}</h1>
            {error && (
                <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 p-3 rounded border border-red-300 dark:border-red-700">
                    {error}
                </div>
            )}
            {/*<textarea*/}
            {/*    className={`w-full h-180 p-4 border border-gray-300 rounded resize-y ${isSaving ? 'opacity-50' : ''}`}*/}
            {/*    name="content"*/}
            {/*    value={displayedContent}*/}
            {/*    onChange={(e) => setDisplayedContent(e.target.value)}*/}
            {/*    placeholder="Start writing..."*/}
            {/*    disabled={isSaving}*/}
            {/*/>*/}
            <RichNoteEditor
                content={displayedContent}
                onUpdate={(newContent) => setDisplayedContent(newContent)}
            />
            <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                    {countWordsFromHtml(displayedContent)} words
                </span>
                <button
                    className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
                    onClick={handleSave}
                    disabled={isSaving}
                >
                    {isSaving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </div>
    )
}