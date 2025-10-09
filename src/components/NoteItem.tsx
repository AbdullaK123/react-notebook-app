'use client'
import { NoteItemProps } from "@/src/lib/types/props";
import { useState } from "react";
import { updateNote } from "@/src/app/actions";

export default function NoteItem({
    id,
    title,
    wordCount,
    onSelectAction
}: NoteItemProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [displayedTitle, setDisplayedTitle] = useState(title)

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
    }

    return (
        <div
            onClick={isEditing ? undefined : onSelectAction}
            className="flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md"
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
                    onBlur={handleSave} // Save when clicking away
                    disabled={isSaving}
                    autoFocus
                />
            ) : (
                <h2
                    className="text-lg font-bold cursor-pointer"
                    onDoubleClick={() => setIsEditing(true)}
                >
                    {displayedTitle}
                </h2>
            )}
            <p className="text-gray-500 dark:text-gray-400">{wordCount} words</p>
        </div>
    )
}