import {Note} from "@/db/schema";

export type NavbarProps = {
    onCreateNotebookAction?: () => void;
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
    noteId: number;
    notebookId: number;
    title: string;
    content: string;
    onSaveAction: (title: string, content: string) => void;
}

export type NoteItemProps = {
    id: number;
    notebookId: number | null;
    title: string;
    wordCount: number;
    selected: boolean;
    onSelectAction: () => void;
    isMenuOpen: boolean;
    onMenuOpen: (x: number, y: number) => void;
    onMenuClose: () => void;
    menuPosition: { x: number; y: number } | null;
}

export type NoteSidebarProps = {
    notes:  Omit<NoteItemProps, 'onSelectAction' | 'selected' | 'isMenuOpen' | 'onMenuOpen' | 'onMenuClose'  | 'menuPosition' >[];
    onSelectAction: (noteId: number) => void;
    selectedNoteId?: number;
    notebookId: number;
    notebookTitle: string;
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

export type NoteItemContextMenuProps = {
    isOpen: boolean;
    x: number;
    y: number;
    notebookId: number;
    onAction: (action: string) => void;
}

export type EditorPageProps = {
    noteItems: Omit<NoteItemProps, 'onSelectAction' | 'selected' | 'isMenuOpen' | 'onMenuOpen' | 'onMenuClose'  | 'menuPosition' >[];
    notes: Note[];
    notebookId: number;
    notebookTitle: string;
}