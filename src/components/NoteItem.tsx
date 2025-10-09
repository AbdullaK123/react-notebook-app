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
}: NoteItemProps) {
    const router = useRouter();
    const [menu, setMenu] = useState<{ x: number, y: number } | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [displayedTitle, setDisplayedTitle] = useState(title || '');

    // Sync local state with props when they change
    useEffect(() => {
        setDisplayedTitle(title || '')
    }, [title])

    async function handleSave() {
        if (displayedTitle === title) {
            setIsEditing(false);
            return;
        }

        setIsSaving(true);
        const formData = new FormData();
        formData.append('title', displayedTitle);

        await updateNote(id, formData);
        setIsSaving(false);
        setIsEditing(false);
        router.refresh();
    }

    const handleAction = async (action: string) => {
        switch (action) {
            case 'delete':
                await deleteNote(id);
                router.refresh();
                break;
            case 'duplicate':
                const fetchedNote = await getNoteById(id);
                if (fetchedNote) {
                    const noteData = new FormData();
                    noteData.append('title', `${fetchedNote.title} (Copy)`);
                    noteData.append('content', fetchedNote.content);
                    noteData.append('notebook_id', notebookId!.toString());
                    await createNote(noteData);
                    router.refresh();
                }
                break;
            case 'rename':
                setIsEditing(true);
                break;
            default:
                break;
        }
    }

    return (
        <>
            <div
                onClick={isEditing ? undefined : onSelectAction}
                className={`flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md cursor-pointer hover:shadow-lg transition-shadow ${ selected ? 'bg-blue-100 dark:bg-[#1e1e1e]' : '' }`}
                onContextMenu={(e) => {
                    e.preventDefault();
                    setMenu({ x: e.clientX, y: e.clientY });
                }}
            >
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

            {menu && (
                <NoteItemContextMenu
                    notebookId={notebookId!}
                    x={menu.x}
                    y={menu.y}
                    onClose={() => setMenu(null)}
                    isOpen={!!menu}
                    onAction={handleAction}
                />
            )}
        </>
    );
}