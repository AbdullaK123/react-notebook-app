'use client'
import {NotebookGridProps, NotebookCardProps} from "@/src/lib/types/props";
import NotebookCard from "@/src/components/NotebookCard";


export default function NotebookGrid({
    notebooks,
    onSelectAction,
    onShowDeleteDialogAction
}: NotebookGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {notebooks.map((notebook: Omit<NotebookCardProps, 'onSelectAction' | 'onShowDeleteDialogAction'>) => (
                <NotebookCard
                    key={notebook.id}
                    {...notebook}
                    onSelectAction={() => onSelectAction(notebook.id)}
                    onShowDeleteDialogAction={() => onShowDeleteDialogAction(notebook.id)}
                />
            ))}
        </div>
    )
}