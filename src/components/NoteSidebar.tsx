'use client'
import {NoteSidebarProps} from "@/src/lib/types/props";
import NoteItem from "@/src/components/NoteItem";
import {createNote} from "@/src/app/actions";
import {useState, useEffect} from "react";
import {useRouter} from "next/navigation";


export default function NoteSidebar({
    notes,
    onSelectAction,
    selectedNoteId,
    notebookId
}: NoteSidebarProps) {

    const router = useRouter();
    const [selectedId, setSelectedId] = useState<number | null>(() => selectedNoteId || null);
    const [error, setError] = useState<string | null>(null);
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [menuPosition, setMenuPosition] = useState<{ x: number; y: number } | null>(null);

    // Sync selectedId with selectedNoteId prop when it changes
    useEffect(() => {
        setSelectedId(selectedNoteId || null);
    }, [selectedNoteId]);

    const handleCreateNote = async () => {
        try {
            setError(null);
            const formData = new FormData();
            formData.append('title', 'Untitled Note');
            formData.append('content', '');
            formData.append('notebook_id', notebookId.toString());
            const result = await createNote(formData);
            if (result?.error) {
                setError(typeof result.error === 'string' ? result.error : 'Failed to create note');
                return;
            }
            router.refresh();
        } catch (err) {
            console.error('Error creating note:', err);
            setError('An unexpected error occurred while creating the note');
        }
    }

    const handleNoteSelect = (noteId: number) => {
        setSelectedId(noteId);
        onSelectAction(noteId);
    }

    const handleMenuOpen = (noteId: number, x: number, y: number) => {
        setOpenMenuId(noteId);
        setMenuPosition({ x, y });
    }

    const handleMenuClose = () => {
        setOpenMenuId(null);
        setMenuPosition(null);
    }

    return (
        <div className="flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md overflow-y-auto">
            <div className="flex gap-4 justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-2">
                <h2 className="text-lg font-semibold mb-2">Notes</h2>
                <p className="text-sm text-gray-500">
                    {notes && notes.length > 0 ? `${notes.length} notes` : 'No notes found'}
                </p>
                <div className="flex gap-2">
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        onClick={handleCreateNote}
                    >
                        Create Note
                    </button>
                </div>
            </div>
            {error && (
                <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 p-3 rounded border border-red-300 dark:border-red-700">
                    {error}
                </div>
            )}
            { (notes && notes.length > 0) ? (
                notes.map(note => (
                    <NoteItem
                        key={note.id}
                        {...note}
                        onSelectAction={() => handleNoteSelect(note.id)}
                        selected={note.id === selectedId}
                        isMenuOpen={openMenuId === note.id}
                        onMenuOpen={(x, y) => handleMenuOpen(note.id, x, y)}
                        onMenuClose={handleMenuClose}
                        menuPosition={openMenuId === note.id ? menuPosition : null}
                    />
                )
            )) : (
                <p className="text-gray-500 text-center">No notes found</p>
            )}
        </div>
    )
}