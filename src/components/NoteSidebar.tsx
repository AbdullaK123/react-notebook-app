'use client'
import {NoteSidebarProps} from "@/src/lib/types/props";
import NoteItem from "@/src/components/NoteItem";
import {createNote} from "@/src/app/actions";
import {useState} from "react";
import {useRouter} from "next/navigation";


export default function NoteSidebar({
    notes,
    onSelectAction,
    selectedNoteId,
    notebookId
}: NoteSidebarProps) {

    const router = useRouter();
    const [selectedId, setSelectedId] = useState<number | null>(() => selectedNoteId || null);

    const handleCreateNote = async () => {
        const formData = new FormData();
        formData.append('title', 'Untitled Note');
        formData.append('content', '');
        formData.append('notebook_id', notebookId.toString());
        await createNote(formData);
        router.refresh();
    }


    return (
        <div className="flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md">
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
            { (notes && notes.length > 0) ? (
                notes.map(note => (
                    <NoteItem
                        key={note.id}
                        {...note}
                        onSelectAction={() => onSelectAction(note.id)}
                        selected={note.id === selectedId}
                    />
                )
            )) : (
                <p className="text-gray-500 text-center">No notes found</p>
            )}
        </div>
    )
}