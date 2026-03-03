import type { Document, CreateDocumentProps } from '@domain/entities/document'

export interface IDocumentRepository {
  create(props: CreateDocumentProps): Promise<Document>
  findAll(): Promise<Document[]>
  findById(id: string): Promise<Document | null>
  updateStatus(id: string, status: 'pending' | 'signed'): Promise<Document>
  delete(id: string): Promise<void>
}