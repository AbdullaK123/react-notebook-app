export type NavbarProps = {
    onCreateNotebookAction: () => void;
};

export type NotebookCardProps = {
    id: number;
    title: string;
    description: string;
    numberOfNotes: number;
    wordCount: number;
    lastUpdated: string;
    onSelectAction: () => void;
    onShowDeleteDialogAction: () => void;
};

export type NotebookGridProps = {
    notebooks: Omit<NotebookCardProps, 'onSelectAction' | 'onShowDeleteDialogAction'>[]
    onSelectAction: (notebookId: number) => void;
    onShowDeleteDialogAction: (notebookId: number) => void;
}

export type NoteEditorProps = {
    noteId?: number;
    title: string;
    content: string;
    onSaveAction: (title: string, content: string) => void;
}

export type NoteItemProps = {
    id: number;
    title: string;
    wordCount: number;
    onSelectAction: () => void;
}

export type NoteSidebarProps = {
    notes: NoteItemProps[];
}

export type ModalProps = {
    isOpen: boolean;
    onCloseAction: () => void;
    title: string;
    children: React.ReactNode;
}

export type CreateNotebookDialogProps = {
    isOpen: boolean;
    onCloseAction: () => void;
}

export type DeleteNotebookDialogProps = {
    notebookId: number;
    isOpen: boolean
    onCloseAction: () => void;
}

export type NoteSidebarContextMenuProps = {
    isOpen: boolean;
    x: number;
    y: number;
    notebookId: number;
    onAction: (action: string) => void;
}