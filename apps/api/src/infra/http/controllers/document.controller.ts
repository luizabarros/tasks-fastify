import type { FastifyRequest, FastifyReply } from 'fastify'
import { CreateDocumentUseCase } from '@application/use-cases/create-document.use-case.js'
import { ListDocumentsUseCase } from '@application/use-cases/list-documents.use-case.js'
import { UpdateDocumentStatusUseCase } from '@application/use-cases/update-document-status.use-case.js'
import { DeleteDocumentUseCase } from '@application/use-cases/delete-document.use-case.js'
import { PrismaDocumentRepository } from '@infra/database/repositories/prisma-document.repository.js'
import type { CreateDocumentDto } from '@shared/dtos/create-document.dto.js'
import type { UpdateDocumentStatusDto } from '@shared/dtos/update-document-status.dto.js'

const repository = new PrismaDocumentRepository()

const createDocumentUseCase = new CreateDocumentUseCase(repository)
const listDocumentsUseCase = new ListDocumentsUseCase(repository)
const updateDocumentStatusUseCase = new UpdateDocumentStatusUseCase(repository)
const deleteDocumentUseCase = new DeleteDocumentUseCase(repository)

export async function createDocumentController(
  request: FastifyRequest<{ Body: CreateDocumentDto }>,
  reply: FastifyReply,
): Promise<void> {
  const document = await createDocumentUseCase.execute(request.body)
  reply.status(201).send(document)
}

export async function listDocumentsController(
  _request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const documents = await listDocumentsUseCase.execute()
  reply.status(200).send(documents)
}

export async function updateDocumentStatusController(
  request: FastifyRequest<{ Params: { id: string }; Body: UpdateDocumentStatusDto }>,
  reply: FastifyReply,
): Promise<void> {
  const document = await updateDocumentStatusUseCase.execute(
    request.params.id,
    request.body.status,
  )
  reply.status(200).send(document)
}

export async function deleteDocumentController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
): Promise<void> {
  await deleteDocumentUseCase.execute(request.params.id)
  reply.status(204).send()
}