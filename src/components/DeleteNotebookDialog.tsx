'use client'
import Modal from "@/src/components/Modal";
import {DeleteNotebookDialogProps} from "@/src/lib/types/props";
import { deleteNotebook } from "@/src/app/actions";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteNotebookDialog({
    notebookId,
    isOpen,
    onCloseAction,
}: DeleteNotebookDialogProps) {
    const [isDeleting, setIsDeleting] = useState(false)
    const router = useRouter()
    const handleSubmit = async () => {
        setIsDeleting(true)
        await deleteNotebook(notebookId);
        onCloseAction();
        setIsDeleting(false)
        router.push('/')
    }

    return (
        <Modal
            isOpen={isOpen}
            onCloseAction={onCloseAction}
            title="Delete Notebook"
        >
            <form
                className="flex flex-col gap-4"
                action={handleSubmit}
            >
                <h3>Are you sure you want to delete this notebook?</h3>
                <div className="flex justify-end gap-2 mt-4">
                    <button
                        type="submit"
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                        disabled={isDeleting}
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                    <button
                        type="button"
                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 ml-2"
                        onClick={onCloseAction}
                        disabled={isDeleting}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </Modal>
    )
}