'use client'

import { Button } from '@/components/ui/button'
import { useUpdateDocumentStatus, useDeleteDocument } from '@/hooks/use-documents'
import type { Document } from '@/services/document.service'

interface Props {
  document: Document
}

export function DocumentActions({ document }: Props) {
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateDocumentStatus()
  const { mutate: deleteDocument, isPending: isDeleting } = useDeleteDocument()

  return (
    <div className="flex gap-2">
      {document.status === 'pending' && (
        <Button
          size="sm"
          onClick={() => updateStatus({ id: document.id, status: 'signed' })}
          disabled={isUpdating}
        >
          {isUpdating ? 'Signing...' : 'Sign'}
        </Button>
      )}

      <Button
        size="sm"
        variant="destructive"
        onClick={() => deleteDocument(document.id)}
        disabled={isDeleting}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </Button>
    </div>
  )
}