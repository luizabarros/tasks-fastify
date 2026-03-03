import type { Document, CreateDocumentProps } from '@domain/entities/document'
import type { IDocumentRepository } from '@domain/repositories/document-repository.interface'

export class CreateDocumentUseCase {
  constructor(private readonly documentRepository: IDocumentRepository) {}

  async execute(props: CreateDocumentProps): Promise<Document> {
    return this.documentRepository.create(props)
  }
}