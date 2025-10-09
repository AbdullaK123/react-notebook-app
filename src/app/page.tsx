import { getNotebookCardProps } from "@/src/lib/services/notebook-service";
import NotebooksPage from "@/src/components/NotebooksPage";

export default async function Home() {
    const notebooks = await getNotebookCardProps();

    return <NotebooksPage notebooks={notebooks} />;
}