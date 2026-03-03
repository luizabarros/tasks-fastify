import { z } from 'zod'

export const createDocumentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().min(1, 'Description is required'),
})

export type CreateDocumentDto = z.infer<typeof createDocumentSchema>