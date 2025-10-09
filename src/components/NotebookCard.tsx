'use client'
import {NotebookCardProps} from "@/src/lib/types/props";
import {useState, useEffect, useRef} from "react";
import {updateNotebook} from "@/src/app/actions";
import { X } from "lucide-react"

function formatLastUpdated(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    }
    if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return `${months} month${months > 1 ? 's' : ''} ago`;
    }
    const years = Math.floor(diffDays / 365);
    return `${years} year${years > 1 ? 's' : ''} ago`;
}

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
    const clickTimerRef = useRef<NodeJS.Timeout | null>(null)

    // Sync local state with props when they change (e.g., after refresh)
    useEffect(() => {
        setDisplayedTitle(title)
        setDisplayedDescription(description)
    }, [title, description])

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (clickTimerRef.current) {
                clearTimeout(clickTimerRef.current)
            }
        }
    }, [])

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

    const handleClick = () => {
        // Clear any existing timer
        if (clickTimerRef.current) {
            clearTimeout(clickTimerRef.current)
        }
        
        // Set a timer to execute single-click action after delay
        clickTimerRef.current = setTimeout(() => {
            onSelectAction()
        }, 250) // 250ms delay to distinguish between click and double-click
    }

    const handleDoubleClick = () => {
        // Clear the single-click timer to prevent navigation
        if (clickTimerRef.current) {
            clearTimeout(clickTimerRef.current)
            clickTimerRef.current = null
        }
        
        // Enter edit mode
        setIsEditing(true)
    }

    return (
        <div
            className="flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md break-words"
            onClick={isEditing ? undefined : handleClick}
            onDoubleClick={isEditing ? undefined : handleDoubleClick}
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
                            >
                                {displayedTitle}
                            </h2>
                            <p
                                className="text-gray-500 dark:text-gray-400 cursor-pointer"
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
                <span>{formatLastUpdated(lastUpdated)}</span>
            </div>
        </div>
    )
}