import EditorPage from "@/src/components/EditorPage";
import {getNoteItemProps, getNotes} from "@/src/lib/services/note-service";
import {NoteItemProps} from "@/src/lib/types/props";
import {getNotebookById} from "@/src/lib/services/notebook-service";

export default async function NotebookPage({
    params
}: {
    params: Promise<{id: string}>
}) {

    const { id } = await params;
    const notebookId = parseInt(id);
    const notebook = await getNotebookById(notebookId);

    const notes = await getNotes(notebookId);
    const noteItems: Omit<NoteItemProps, 'onSelectAction' | 'selected' | 'isMenuOpen' | 'onMenuOpen' | 'onMenuClose'  | 'menuPosition' >[] = await getNoteItemProps(notebookId)

    return <EditorPage notes={notes} noteItems={noteItems} notebookId={notebookId} notebookTitle={notebook?.title || 'Untitled Notebook'} />
}