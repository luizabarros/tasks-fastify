import { api } from '@/lib/axios'

export type DocumentStatus = 'pending' | 'signed'

export interface Document {
  id: string
  title: string
  description: string
  status: DocumentStatus
  created_at: string
}

export interface CreateDocumentPayload {
  title: string
  description: string
}

export const documentService = {
  async list(): Promise<Document[]> {
    const { data } = await api.get('/api/documents')
    return data
  },

  async create(payload: CreateDocumentPayload): Promise<Document> {
    const { data } = await api.post('/api/documents', payload)
    return data
  },

  async updateStatus(id: string, status: DocumentStatus): Promise<Document> {
    const { data } = await api.patch(`/api/documents/${id}/status`, { status })
    return data
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/api/documents/${id}`)
  },
}