import { EditorProvider } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Link from "@tiptap/extension-link"
import Typography from "@tiptap/extension-typography"
import TaskList from "@tiptap/extension-task-list"
import TaskItem from "@tiptap/extension-task-item"

const extensions = [
    StarterKit, // headings, lists, hr, blockquote, inline marks, etc.
    Link.configure({ autolink: true, openOnClick: false }),
    Typography,
    TaskList,
    TaskItem.configure({ nested: true })
]

type RichNoteEditorProps = {
    content: string;
    onUpdate: (content: string) => void;
}

export default function RichNoteEditor({ content, onUpdate }: RichNoteEditorProps) {
  return (
    <EditorProvider
        extensions={extensions}
        content={content}
        immediatelyRender={false}
        onUpdate={({ editor }) => {
            onUpdate(editor.getHTML())
        }}
        editorProps={{
            attributes: {
                class: "prose prose-sm focus:outline-none min-h-full"
            }
        }}
    />
  );
}