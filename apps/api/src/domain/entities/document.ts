export type DocumentStatus = 'pending' | 'signed'

export interface Document {
  id: string
  title: string
  description: string
  status: DocumentStatus
  created_at: Date
}

export interface CreateDocumentProps {
  title: string
  description: string
}

export function createDocument(props: CreateDocumentProps): Omit<Document, 'id' | 'created_at'> {
  return {
    title: props.title,
    description: props.description,
    status: 'pending',
  }
}