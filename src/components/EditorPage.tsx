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
}: EditorPageProps) {

    const [displayedNote, setDisplayedNote] = useState<Note | null>(
        notes.length > 0 ? notes[0] : null // Select first note by default
    );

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
            <div className="flex flex-1 overflow-hidden">
                <NoteSidebar
                    onSelectAction={handleNoteSelect}
                    notes={noteItems}
                    selectedNoteId={displayedNote?.id}
                    notebookId={notebookId}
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