import { describe, it, expect, vi, beforeEach } from 'vitest'
import { CreateDocumentUseCase } from '../../../src/application/use-cases/create-document.use-case'
import type { IDocumentRepository } from '../../../src/domain/repositories/document-repository.interface'
import type { Document } from '../../../src/domain/entities/document'

const makeDocument = (overrides?: Partial<Document>): Document => ({
  id: 'fake-id',
  title: 'Test Document',
  description: 'Test Description',
  status: 'pending',
  created_at: new Date(),
  ...overrides,
})

const makeRepository = (): IDocumentRepository => ({
  create: vi.fn(),
  findAll: vi.fn(),
  findById: vi.fn(),
  updateStatus: vi.fn(),
  delete: vi.fn(),
})

describe('CreateDocumentUseCase', () => {
  let repository: IDocumentRepository
  let sut: CreateDocumentUseCase

  beforeEach(() => {
    repository = makeRepository()
    sut = new CreateDocumentUseCase(repository)
  })

  it('should create a document with pending status', async () => {
    const document = makeDocument()
    vi.mocked(repository.create).mockResolvedValue(document)

    const result = await sut.execute({
      title: 'Test Document',
      description: 'Test Description',
    })

    expect(result.status).toBe('pending')
    expect(repository.create).toHaveBeenCalledWith({
      title: 'Test Document',
      description: 'Test Description',
    })
  })

  it('should return the created document', async () => {
    const document = makeDocument()
    vi.mocked(repository.create).mockResolvedValue(document)

    const result = await sut.execute({
      title: 'Test Document',
      description: 'Test Description',
    })

    expect(result).toEqual(document)
  })
})