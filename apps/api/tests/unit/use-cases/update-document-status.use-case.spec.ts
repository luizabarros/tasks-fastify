import { describe, it, expect, vi, beforeEach } from 'vitest'
import { UpdateDocumentStatusUseCase } from '../../../src/application/use-cases/update-document-status.use-case'
import type { IDocumentRepository } from '../../../src/domain/repositories/document-repository.interface'
import type { Document } from '../../../src/domain/entities/document'
import { AppError } from '../../../src/shared/errors/app-error'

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

describe('UpdateDocumentStatusUseCase', () => {
  let repository: IDocumentRepository
  let sut: UpdateDocumentStatusUseCase

  beforeEach(() => {
    repository = makeRepository()
    sut = new UpdateDocumentStatusUseCase(repository)
  })

  it('should update document status to signed', async () => {
    const document = makeDocument()
    const updated = makeDocument({ status: 'signed' })
    vi.mocked(repository.findById).mockResolvedValue(document)
    vi.mocked(repository.updateStatus).mockResolvedValue(updated)

    const result = await sut.execute('fake-id', 'signed')

    expect(result.status).toBe('signed')
    expect(repository.updateStatus).toHaveBeenCalledWith('fake-id', 'signed')
  })

  it('should throw AppError when document not found', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null)

    await expect(sut.execute('invalid-id', 'signed')).rejects.toThrow(AppError)
    await expect(sut.execute('invalid-id', 'signed')).rejects.toThrow('Document not found')
  })
})