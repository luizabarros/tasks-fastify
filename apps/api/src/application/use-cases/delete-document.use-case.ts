import type { IDocumentRepository } from '@domain/repositories/document-repository.interface'
import { AppError } from '@shared/errors/app-error'

export class DeleteDocumentUseCase {
  constructor(private readonly documentRepository: IDocumentRepository) {}

  async execute(id: string): Promise<void> {
    const document = await this.documentRepository.findById(id)

    if (!document) {
      throw AppError.notFound('Document')
    }

    await this.documentRepository.delete(id)
  }
}