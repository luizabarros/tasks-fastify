import { describe, it, expect, vi, beforeEach } from 'vitest'
import { DeleteDocumentUseCase } from '../../../src/application/use-cases/delete-document.use-case'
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

describe('DeleteDocumentUseCase', () => {
  let repository: IDocumentRepository
  let sut: DeleteDocumentUseCase

  beforeEach(() => {
    repository = makeRepository()
    sut = new DeleteDocumentUseCase(repository)
  })

  it('should delete document successfully', async () => {
    const document = makeDocument()
    vi.mocked(repository.findById).mockResolvedValue(document)
    vi.mocked(repository.delete).mockResolvedValue(undefined)

    await expect(sut.execute('fake-id')).resolves.not.toThrow()
    expect(repository.delete).toHaveBeenCalledWith('fake-id')
  })

  it('should throw AppError when document not found', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null)

    await expect(sut.execute('invalid-id')).rejects.toThrow(AppError)
    await expect(sut.execute('invalid-id')).rejects.toThrow('Document not found')
  })
})