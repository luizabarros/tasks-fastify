import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ListDocumentsUseCase } from '../../../src/application/use-cases/list-documents.use-case'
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

describe('ListDocumentsUseCase', () => {
  let repository: IDocumentRepository
  let sut: ListDocumentsUseCase

  beforeEach(() => {
    repository = makeRepository()
    sut = new ListDocumentsUseCase(repository)
  })

  it('should return all documents', async () => {
    const documents = [makeDocument(), makeDocument({ id: 'fake-id-2' })]
    vi.mocked(repository.findAll).mockResolvedValue(documents)

    const result = await sut.execute()

    expect(result).toEqual(documents)
    expect(repository.findAll).toHaveBeenCalledOnce()
  })

  it('should return empty array when no documents exist', async () => {
    vi.mocked(repository.findAll).mockResolvedValue([])

    const result = await sut.execute()

    expect(result).toEqual([])
  })
})