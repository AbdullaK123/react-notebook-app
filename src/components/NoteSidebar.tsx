import {NoteSidebarProps} from "@/src/lib/types/props";
import NoteItem from "@/src/components/NoteItem";


export default function NoteSidebar({
    notes
}: NoteSidebarProps) {
    return (
        <div className="flex flex-col gap-2 bg-white dark:bg-[#1a1a1a] rounded-lg p-4 shadow-md">
            { notes.map(note => (
                <NoteItem
                    key={note.id}
                    {...note}
                />
            ))}
        </div>
    )
}