'use client'
import { NavbarProps } from "@/src/lib/types/props";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar({ onCreateNotebookAction }: NavbarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const isHomePage = pathname === '/';

    return (
        <nav className="bg-white dark:bg-[#1a1a1a] p-4 shadow-md flex justify-between items-center sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2">
                <h1
                    className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => router.push('/')}
                    aria-label="Home"
                >
                    Notely
                </h1>
            </div>
            <div className="flex gap-3 items-center">
                {isHomePage && onCreateNotebookAction && (
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm"
                        onClick={onCreateNotebookAction}
                    >
                        + New Notebook
                    </button>
                )}
                {!isHomePage && (
                    <button
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                        onClick={() => router.back()}
                    >
                        ← Back
                    </button>
                )}
            </div>
        </nav>
    )
}