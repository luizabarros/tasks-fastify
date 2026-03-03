'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DocumentStatusBadge } from './document-status-badge'
import { DocumentActions } from './document-actions'
import { useDocuments } from '@/hooks/use-documents'

export function DocumentTable() {
  const { data: documents, isLoading, isError } = useDocuments()

  if (isLoading) {
    return <p className="text-sm text-gray-500">Loading documents...</p>
  }

  if (isError) {
    return <p className="text-sm text-red-500">Failed to load documents.</p>
  }

  if (!documents?.length) {
    return <p className="text-sm text-gray-500">No documents found.</p>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {documents.map((document) => (
          <TableRow key={document.id}>
            <TableCell className="font-medium">{document.title}</TableCell>
            <TableCell>{document.description}</TableCell>
            <TableCell>
              <DocumentStatusBadge status={document.status} />
            </TableCell>
            <TableCell>{new Date(document.created_at).toLocaleDateString()}</TableCell>
            <TableCell>
              <DocumentActions document={document} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}