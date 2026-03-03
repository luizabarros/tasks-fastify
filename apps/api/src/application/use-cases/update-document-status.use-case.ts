import type { Document, DocumentStatus } from '@domain/entities/document'
import type { IDocumentRepository } from '@domain/repositories/document-repository.interface'
import { AppError } from '@shared/errors/app-error'

export class UpdateDocumentStatusUseCase {
  constructor(private readonly documentRepository: IDocumentRepository) {}

  async execute(id: string, status: DocumentStatus): Promise<Document> {
    const document = await this.documentRepository.findById(id)

    if (!document) {
      throw AppError.notFound('Document')
    }

    return this.documentRepository.updateStatus(id, status)
  }
}