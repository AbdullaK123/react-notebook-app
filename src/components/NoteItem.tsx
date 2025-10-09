'use client'
import { NoteItemProps } from "@/src/lib/types/props";
import { useState, useEffect } from "react";
import { createNote, deleteNote, updateNote, getNoteById } from "@/src/app/actions";
import NoteItemContextMenu from "@/src/components/NoteItemContextMenu";
import { useRouter } from "next/navigation";

export default function NoteItem({
    id,
    notebookId,
    title,
    wordCount,
    selected,
    onSelectAction,
    isMenuOpen,
    onMenuOpen,
    onMenuClose,
    menuPosition,
}: NoteItemProps) {
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [displayedTitle, setDisplayedTitle] = useState(title || '');
    const [error, setError] = useState<string | null>(null);

    // Sync local state with props when they change
    useEffect(() => {
        setDisplayedTitle(title || '')
        setError(null)
    }, [title])

    async function handleSave() {
        if (displayedTitle === title) {
            setIsEditing(false);
            return;
        }

        try {
            setIsSaving(true);
            setError(null);
            const formData = new FormData();
            formData.append('title', displayedTitle);

            const result = await updateNote(id, formData);
            if (result?.error) {
                setError(typeof result.error === 'string' ? result.error : 'Failed to update note title');
                setIsSaving(false);
                return;
            }
            setIsSaving(false);
            setIsEditing(false);
            router.refresh();
        } catch (err) {
            console.error('Error saving note title:', err);
            setError('An unexpected error occurred');
            setIsSaving(false);
        }
    }

    const handleAction = async (action: string) => {
        try {
            setError(null);
            switch (action) {
                case 'delete':
                    const deleteResult = await deleteNote(id);
                    if (deleteResult?.error) {
                        setError(typeof deleteResult.error === 'string' ? deleteResult.error : 'Failed to delete note');
                        return;
                    }
                    router.refresh();
                    break;
                case 'duplicate':
                    const fetchedNote = await getNoteById(id);
                    if (fetchedNote) {
                        const noteData = new FormData();
                        noteData.append('title', `${fetchedNote.title} (Copy)`);
                        noteData.append('content', fetchedNote.content);
                        noteData.append('notebook_id', notebookId!.toString());
                        const createResult = await createNote(noteData);
                        if (createResult?.error) {
                            setError(typeof createResult.error === 'string' ? createResult.error : 'Failed to duplicate note');
                            return;
                        }
                        router.refresh();
                    }
                    break;
                case 'rename':
                    setIsEditing(true);
                    break;
                default:
                    break;
            }
        } catch (err) {
            console.error('Error performing action:', err);
            setError('An unexpected error occurred');
        }
    }

    return (
        <>
            <div
                onClick={isEditing ? undefined : onSelectAction}
                className={`flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md cursor-pointer hover:shadow-lg transition-shadow ${ selected ? 'bg-blue-100 dark:bg-[#1e1e1e]' : '' }`}
                onContextMenu={(e) => {
                    e.preventDefault();
                    onMenuOpen(e.clientX, e.clientY);
                }}
            >
                {error && (
                    <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 p-2 rounded border border-red-300 dark:border-red-700 text-sm">
                        {error}
                    </div>
                )}
                <div
                    onClick={(e) => isEditing && e.stopPropagation()} // Prevent navigation when editing
                >
                    {isEditing ? (
                        <input
                            name="title"
                            value={displayedTitle}
                            onChange={(e) => setDisplayedTitle(e.target.value)}
                            className={`w-full p-2 border border-gray-300 rounded ${isSaving ? 'opacity-50' : ''}`}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleSave();
                                }
                                if (e.key === 'Escape') {
                                    setDisplayedTitle(title);
                                    setIsEditing(false);
                                }
                            }}
                            onBlur={handleSave}
                            disabled={isSaving}
                            autoFocus
                        />
                    ) : (
                        <h2
                            className="text-lg font-bold"
                            onDoubleClick={(e) => {
                                e.stopPropagation(); // Prevent navigation on double-click
                                setIsEditing(true);
                            }}
                        >
                            {displayedTitle}
                        </h2>
                    )}
                </div>
                <p className="text-gray-500 dark:text-gray-400">{wordCount} words</p>
            </div>

            {isMenuOpen && menuPosition && (
                <NoteItemContextMenu
                    notebookId={notebookId!}
                    x={menuPosition.x}
                    y={menuPosition.y}
                    onClose={onMenuClose}
                    isOpen={isMenuOpen}
                    onAction={handleAction}
                />
            )}
        </>
    );
}