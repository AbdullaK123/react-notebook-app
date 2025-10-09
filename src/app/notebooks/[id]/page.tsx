import EditorPage from "@/src/components/EditorPage";
import {getNoteItemProps, getNotes} from "@/src/lib/services/note-service";
import {NoteItemProps} from "@/src/lib/types/props";

export default async function NotebookPage({
    params
}: {
    params: Promise<{id: string}>
}) {

    const { id } = await params;
    const notebookId = parseInt(id);

    const notes = await getNotes(notebookId);
    const noteItems: Omit<NoteItemProps, 'onSelectAction'>[] = await getNoteItemProps(notebookId)

    return <EditorPage notes={notes} noteItems={noteItems} notebookId={notebookId} />
}