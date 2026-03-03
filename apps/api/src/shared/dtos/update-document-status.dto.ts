import { z } from 'zod'

export const updateDocumentStatusSchema = z.object({
  status: z.enum(['pending', 'signed']),
})

export type UpdateDocumentStatusDto = z.infer<typeof updateDocumentStatusSchema>