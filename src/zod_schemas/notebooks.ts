import { z } from "zod"

export const createNotebookSchema = z.object({
    name: z.string().min(1).max(255),
    description: z.string().min(1).max(255).optional(),
})

export const updateNotebookSchema = z.object({
    name: z.string().min(1).max(255).optional(),
    description: z.string().min(1).max(255).optional(),
})

