import { z } from "zod"

export const createNoteSchema = z.object({
    title: z.string().min(1).max(255),
    content: z.string().min(0), // Allow empty content for new notes
    notebook_id: z.number()
})

export const updateNoteSchema = z.object({
    title: z.string().min(1).max(255).optional(),
    content: z.string().min(0).optional(), // Allow empty content
    notebook_id: z.number().optional(),
})