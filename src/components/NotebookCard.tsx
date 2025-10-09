'use client'
import {NotebookCardProps} from "@/src/lib/types/props";
import {useState, useEffect} from "react";
import {deleteNotebook, updateNotebook} from "@/src/app/actions";
import { X } from "lucide-react"

export default function NotebookCard({
    id,
    title,
    description,
    wordCount,
    numberOfNotes,
    lastUpdated,
    onSelectAction,
    onShowDeleteDialogAction
}: NotebookCardProps) {

    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [displayedTitle, setDisplayedTitle] = useState(title)
    const [displayedDescription, setDisplayedDescription] = useState(description)

    // Sync local state with props when they change (e.g., after refresh)
    useEffect(() => {
        setDisplayedTitle(title)
        setDisplayedDescription(description)
    }, [title, description])

    const handleSave = async () => {
        // Don't save if nothing changed
        if (displayedTitle === title && displayedDescription === description) {
            setIsEditing(false);
            return;
        }

        setIsSaving(true);
        const formData = new FormData();
        formData.append('name', displayedTitle);
        formData.append('description', displayedDescription);
        await updateNotebook(id, formData);
        setIsSaving(false);
        setIsEditing(false); // Close edit mode after save
    }

    return (
        <div
            className="flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md break-words"
            onClick={isEditing ? undefined : onSelectAction} // Don't trigger onSelect when editing
        >
            <div className="flex justify-end">
                {/* x icon for deleting */}
                <X
                    size="1.5rem"
                    className="text-red-500 cursor-pointer"
                    onClick={(e) => {
                        e.stopPropagation()
                        onShowDeleteDialogAction()
                    }}
                />
            </div>
            <div
                className="flex flex-col gap-2 break-words"
                onClick={(e) => e.stopPropagation()}
                onDoubleClick={() => setIsEditing(true)}
            >
                {
                    isEditing ? (
                        <>
                            <input
                                name="title"
                                value={displayedTitle}
                                onChange={(e) => setDisplayedTitle(e.target.value)}
                                className={`w-full p-2 border border-gray-300 rounded ${isSaving ? 'opacity-50' : ''}`}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault(); // Prevent default form behavior
                                        handleSave();
                                    }
                                    if (e.key === 'Escape') {
                                        // Cancel edit on Escape
                                        setDisplayedTitle(title);
                                        setDisplayedDescription(description);
                                        setIsEditing(false);
                                    }
                                }}
                                disabled={isSaving}
                                autoFocus
                            />
                            <textarea
                                name="description"
                                value={displayedDescription}
                                onChange={(e) => setDisplayedDescription(e.target.value)}
                                className={`w-full p-2 border break-words border-gray-300 rounded ${isSaving ? 'opacity-50' : ''}`}
                                onKeyDown={(e) => {
                                    // Ctrl/Cmd + Enter to save in textarea
                                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                                        handleSave();
                                    }
                                    if (e.key === 'Escape') {
                                        setDisplayedTitle(title);
                                        setDisplayedDescription(description);
                                        setIsEditing(false);
                                    }
                                }}
                                onBlur={handleSave} // Save when clicking away
                                disabled={isSaving}
                                rows={3}
                            />
                        </>
                    ) : (
                        <>
                            <h2
                                className="text-lg font-bold cursor-pointer"
                                onDoubleClick={() => setIsEditing(true)}
                            >
                                {displayedTitle}
                            </h2>
                            <p
                                className="text-gray-500 dark:text-gray-400 cursor-pointer"
                                onDoubleClick={() => setIsEditing(true)}
                            >
                                {displayedDescription || 'No description'}
                            </p>
                        </>
                    )
                }
            </div>
            <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>{wordCount} words</span>
                <span>{numberOfNotes} notes</span>
                <span>{lastUpdated}</span>
            </div>
        </div>
    )
}