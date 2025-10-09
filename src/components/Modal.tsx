'use client'
import {ModalProps} from "@/src/lib/types/props";
import { useEffect } from "react";

export default function Modal({
    isOpen,
    onCloseAction,
    title,
    children,
}: ModalProps) {

    // Handle Escape key globally
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onCloseAction();
            }
        };

        document.addEventListener('keydown', handleEscape);

        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onCloseAction]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
            onClick={onCloseAction}
        >
            <div
                className="bg-white dark:bg-[#1a1a1a] rounded-lg p-6 shadow-xl max-w-md w-full mx-4"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 id="modal-title" className="text-lg font-bold">
                        {title}
                    </h2>
                    <button
                        onClick={onCloseAction}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        aria-label="Close modal"
                    >
                        ✕
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}