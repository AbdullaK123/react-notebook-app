'use client'
import { NoteItemContextMenuProps } from "@/src/lib/types/props";
import { useEffect } from "react";
import { Copy, Edit, Trash } from "lucide-react";

export default function NoteItemContextMenu({
    x,
    y,
    isOpen,
    onAction,
    onClose,
}: NoteItemContextMenuProps & { onClose: () => void }) {

    // Close on click outside or Escape
    useEffect(() => {
        if (!isOpen) return;

        const handleClick = () => onClose();
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        document.addEventListener('click', handleClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('click', handleClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed z-50 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl py-1 min-w-[150px]"
            style={{
                top: y,
                left: x,
            }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking menu
        >
            <button
                className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm"
                onClick={() => {
                    onAction('rename');
                    onClose();
                }}
            >
                <Edit className="mr-2 h-4 w-4" />
                <p>Rename</p>
            </button>
            <button
                className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm"
                onClick={() => {
                    onAction('duplicate');
                    onClose();
                }}
            >
                <Copy className="mr-2 h-4 w-4" />
                <p>Duplicate</p>
            </button>
            <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
            <button
                className="w-full px-4 py-2 text-left hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors text-sm"
                onClick={() => {
                    onAction('delete');
                    onClose();
                }}
            >
                <Trash className="mr-2 h-4 w-4" />
                <p>Delete</p>
            </button>
        </div>
    );
}