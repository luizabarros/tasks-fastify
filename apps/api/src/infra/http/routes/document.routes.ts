import type { FastifyInstance } from 'fastify'
import { createDocumentSchema } from '@shared/dtos/create-document.dto.js'
import { updateDocumentStatusSchema } from '@shared/dtos/update-document-status.dto.js'
import {
  createDocumentController,
  listDocumentsController,
  updateDocumentStatusController,
  deleteDocumentController,
} from '@infra/http/controllers/document.controller.js'
import { z } from 'zod'

export async function documentRoutes(app: FastifyInstance): Promise<void> {
  app.post(
    '/documents',
    {
      schema: {
        body: createDocumentSchema,
        response: {
          201: z.object({
            id: z.string(),
            title: z.string(),
            description: z.string(),
            status: z.enum(['pending', 'signed']),
            created_at: z.string(),
          }),
        },
      },
    },
    createDocumentController,
  )

  app.get(
    '/documents',
    {
      schema: {
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              title: z.string(),
              description: z.string(),
              status: z.enum(['pending', 'signed']),
              created_at: z.string(),
            }),
          ),
        },
      },
    },
    listDocumentsController,
  )

  app.patch(
    '/documents/:id/status',
    {
      schema: {
        params: z.object({ id: z.string().uuid() }),
        body: updateDocumentStatusSchema,
        response: {
          200: z.object({
            id: z.string(),
            title: z.string(),
            description: z.string(),
            status: z.enum(['pending', 'signed']),
            created_at: z.string(),
          }),
        },
      },
    },
    updateDocumentStatusController,
  )

  app.delete(
    '/documents/:id',
    {
      schema: {
        params: z.object({ id: z.string().uuid() }),
        response: { 204: z.null() },
      },
    },
    deleteDocumentController,
  )
}