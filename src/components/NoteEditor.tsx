'use client'
import { NoteEditorProps } from "@/src/lib/types/props";
import { updateNote } from "@/src/app/actions";
import {useCallback, useEffect, useState} from "react";
import {useRouter} from "next/navigation";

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

    // Sync content when switching notes
    useEffect(() => {
        setDisplayedContent(content)
    }, [content, noteId])

    const handleSave = useCallback (async () => {
        if (displayedContent.trim() === content) {
            return;
        }
        setIsSaving(true)
        const formData = new FormData();
        const trimmedContent = displayedContent.trim();
        formData.append('content', trimmedContent);
        formData.append('title', title);
        formData.append('notebook_id', notebookId.toString());
        await updateNote(noteId!, formData);
        onSaveAction(title, trimmedContent)
        setIsSaving(false)
        router.refresh();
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
        <div className="flex flex-col gap-4 bg-white dark:bg-[#1a1a1a] rounded-lg p-6 shadow-md">
            <h1 className="text-2xl font-bold">{title}</h1>
            <textarea
                className={`w-full h-96 p-4 border border-gray-300 rounded resize-y ${isSaving ? 'opacity-50' : ''}`}
                name="content"
                value={displayedContent}
                onChange={(e) => setDisplayedContent(e.target.value)}
                placeholder="Start writing..."
                disabled={isSaving}
            />
            <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                    {displayedContent.split(/\s+/).filter(w => w).length} words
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