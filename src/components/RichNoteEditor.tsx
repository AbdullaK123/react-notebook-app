'use client'
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Link from "@tiptap/extension-link"
import Typography from "@tiptap/extension-typography"
import TaskList from "@tiptap/extension-task-list"
import TaskItem from "@tiptap/extension-task-item"
import { useEffect } from "react"

const extensions = [
    StarterKit,
    Link.configure({ autolink: true, openOnClick: false }),
    Typography,
    TaskList,
    TaskItem.configure({ nested: true }),
]

type RichNoteEditorProps = {
    content: string
    onUpdate: (content: string) => void
}

export default function RichNoteEditor({ content, onUpdate }: RichNoteEditorProps) {
    const editor = useEditor({
        extensions,
        content,
        immediatelyRender: false,
        editorProps: {
            attributes: {
                // Styles applied directly to the ProseMirror content element
                class: [
                    // Typography (requires @tailwindcss/typography)
                    "prose prose-sm sm:prose-base max-w-none",
                    "prose-headings:font-semibold",
                    "prose-h1:text-3xl sm:prose-h1:text-4xl prose-h1:mb-3",
                    "prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-8 prose-h2:mb-2",
                    "prose-h3:text-xl sm:prose-h3:text-2xl",
                    // Lists & quotes
                    "prose-ul:list-disc prose-ol:list-decimal",
                    "prose-li:marker:text-slate-400",
                    "prose-blockquote:border-l-4 prose-blockquote:pl-4 prose-blockquote:text-slate-600",
                    // Code, hr, links
                    "prose-code:before:content-[''] prose-code:after:content-['']",
                    "prose-pre:bg-slate-900 prose-pre:text-slate-100",
                    "prose-hr:my-8",
                    "prose-a:text-blue-600 hover:prose-a:underline",
                    // Dark mode
                    "dark:prose-invert dark:prose-a:text-blue-400 dark:prose-blockquote:text-slate-300",
                    // Editor ergonomics
                    "focus:outline-none min-h-[16rem]",
                ].join(" "),
            },
        },
        onUpdate: ({ editor }) => onUpdate(editor.getHTML()),
    })

    // Keep editor content in sync when switching notes
    useEffect(() => {
        if (!editor) return
        const current = editor.getHTML()
        if (current !== content) {
            editor.commands.setContent(content, { emitUpdate: false })
        }
    }, [content, editor])

    return (
        // Wrapper gives you padding, border, background, and focus ring
        <EditorContent editor={editor} />
    )
}
