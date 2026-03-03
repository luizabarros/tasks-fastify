import type { IDocumentRepository } from '@domain/repositories/document-repository.interface'
import type { Document, CreateDocumentProps, DocumentStatus } from '@domain/entities/document'
import { prisma } from '../prisma/prisma-client.js'

export class PrismaDocumentRepository implements IDocumentRepository {
  async create(props: CreateDocumentProps): Promise<Document> {
    const document = await prisma.document.create({
      data: {
        title: props.title,
        description: props.description,
      },
    })

    return this.mapToDomain(document)
  }

  async findAll(): Promise<Document[]> {
    const documents = await prisma.document.findMany({
      orderBy: { created_at: 'desc' },
    })

    return documents.map(this.mapToDomain)
  }

  async findById(id: string): Promise<Document | null> {
    const document = await prisma.document.findUnique({
      where: { id },
    })

    if (!document) return null

    return this.mapToDomain(document)
  }

  async updateStatus(id: string, status: DocumentStatus): Promise<Document> {
    const document = await prisma.document.update({
      where: { id },
      data: { status },
    })

    return this.mapToDomain(document)
  }

  async delete(id: string): Promise<void> {
    await prisma.document.delete({
      where: { id },
    })
  }

  private mapToDomain(raw: {
    id: string
    title: string
    description: string
    status: 'pending' | 'signed'
    created_at: Date
  }): Document {
    return {
      id: raw.id,
      title: raw.title,
      description: raw.description,
      status: raw.status,
      created_at: raw.created_at,
    }
  }
}