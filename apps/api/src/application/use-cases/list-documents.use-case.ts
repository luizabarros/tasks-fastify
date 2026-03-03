import type { Document } from '@domain/entities/document'
import type { IDocumentRepository } from '@domain/repositories/document-repository.interface'

export class ListDocumentsUseCase {
  constructor(private readonly documentRepository: IDocumentRepository) {}

  async execute(): Promise<Document[]> {
    return this.documentRepository.findAll()
  }
}