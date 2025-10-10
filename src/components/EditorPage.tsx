'use client'
import { EditorPageProps } from "@/src/lib/types/props";
import NoteSidebar from "@/src/components/NoteSidebar";
import NoteEditor from "@/src/components/NoteEditor";
import { useState, useEffect } from "react";
import { Note } from "@/db/schema"
import Navbar from "@/src/components/Navbar";

export default function EditorPage({
    notes,
    noteItems,
    notebookId,
    notebookTitle,
}: EditorPageProps) {

    const [displayedNote, setDisplayedNote] = useState<Note | null>(
        notes.length > 0 ? notes[0] : null // Select first note by default
    );

    // Sync displayedNote with notes prop changes (for create/delete/refresh)
    useEffect(() => {
        if (notes.length === 0) {
            // No notes available
            setDisplayedNote(null);
        } else if (displayedNote === null) {
            // No note selected but notes exist - select the newest note (highest ID)
            const newestNote = notes.reduce((newest, note) => 
                note.id > newest.id ? note : newest
            , notes[0]);
            setDisplayedNote(newestNote);
        } else {
            // Check if currently displayed note still exists
            const currentNoteStillExists = notes.find(note => note.id === displayedNote.id);
            if (currentNoteStillExists) {
                // Update the displayed note with fresh data from props
                setDisplayedNote(currentNoteStillExists);
            } else {
                // Current note was deleted, select first available note
                setDisplayedNote(notes[0]);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [notes]); // Only depend on notes array changes, displayedNote is intentionally excluded

    const handleNoteSelect = (noteId: number) => {
        const selectedNote = notes.find(note => note.id === noteId);
        if (selectedNote) {
            setDisplayedNote(selectedNote);
        }
    }

    const handleOnSave = (title: string, content: string) => {
        if (!displayedNote) return;

        // Update the displayed note with new values
        setDisplayedNote({
            ...displayedNote,
            title,
            content,
        });
    }

    return (
        <div className="flex flex-col h-screen">
            <Navbar />
            <div className="flex gap-2 flex-1 overflow-hidden">
                <NoteSidebar
                    onSelectAction={handleNoteSelect}
                    notes={noteItems}
                    selectedNoteId={displayedNote?.id}
                    notebookId={notebookId}
                    notebookTitle={notebookTitle}
                />

                <div className="flex-1 overflow-auto">
                    {displayedNote ? (
                        <NoteEditor
                            noteId={displayedNote.id}
                            notebookId={notebookId}
                            title={displayedNote.title}
                            content={displayedNote.content}
                            onSaveAction={handleOnSave}
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            <div className="text-center">
                                <p className="text-xl mb-2">No note selected</p>
                                <p className="text-sm">Select a note from the sidebar or create a new one</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}