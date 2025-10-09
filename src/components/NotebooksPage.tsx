'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar";
import NotebookGrid from "@/src/components/NotebookGrid";
import CreateNotebookDialog from "@/src/components/CreateNotebookDialog";
import DeleteNotebookDialog from "@/src/components/DeleteNotebookDialog";
import { NotebookCardProps } from "@/src/lib/types/props";

interface NotebooksPageProps {
    notebooks: Omit<NotebookCardProps, 'onSelectAction' | 'onShowDeleteDialogAction'>[];
}

export default function NotebooksPage({ notebooks }: NotebooksPageProps) {
    const [deletingNotebookId, setDeletingNotebookId] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const router = useRouter();

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar onCreateNotebookAction={() => setIsCreating(true)} />

            <NotebookGrid
                notebooks={notebooks}
                onSelectAction={(id) => router.push(`/notebooks/${id}`)}
                onShowDeleteDialogAction={(id) => setDeletingNotebookId(id)}
            />

            <CreateNotebookDialog
                isOpen={isCreating}
                onCloseAction={() => setIsCreating(false)}
            />

            {deletingNotebookId && (
                <DeleteNotebookDialog
                    notebookId={deletingNotebookId}
                    isOpen={!!deletingNotebookId}
                    onCloseAction={() => setDeletingNotebookId(null)}
                />
            )}
        </div>
    );
}