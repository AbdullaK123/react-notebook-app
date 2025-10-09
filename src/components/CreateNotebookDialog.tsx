'use client'
import Modal from "@/src/components/Modal";
import { CreateNotebookDialogProps } from "@/src/lib/types/props";
import { createNotebook } from "@/src/app/actions";

export default function CreateNotebookDialog({
                                                 isOpen,
                                                 onCloseAction
                                             }: CreateNotebookDialogProps) {
    return (
        <Modal isOpen={isOpen} onCloseAction={onCloseAction} title="Create Notebook">
            <form
                className="flex flex-col gap-4"
                action={async (formData) => {
                    await createNotebook(formData);
                    onCloseAction(); // Close modal after successful creation
                }}
            >
                <input
                    type="text"
                    placeholder="Notebook Name"
                    name="name"
                    className="border border-gray-300 rounded p-2 w-full"
                    required
                />
                <textarea
                    placeholder="Description"
                    name="description"
                    className="border border-gray-300 rounded p-2 w-full h-24"
                />
                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                        onClick={onCloseAction}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Create
                    </button>
                </div>
            </form>
        </Modal>
    )
}