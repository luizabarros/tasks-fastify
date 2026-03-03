'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useUpdateDocumentStatus, useDeleteDocument } from '@/hooks/use-documents'
import type { Document } from '@/services/document.service'

interface Props {
  document: Document
}

export function DocumentActions({ document }: Props) {
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateDocumentStatus()
  const { mutate: deleteDocument, isPending: isDeleting } = useDeleteDocument()
  const [isSignOpen, setIsSignOpen] = React.useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false)

  return (
    <div className="flex gap-2">
      {document.status === 'pending' && (
        <Dialog open={isSignOpen} onOpenChange={setIsSignOpen}>
          <DialogTrigger asChild>
            <Button size="sm" disabled={isUpdating}>
              {isUpdating ? 'Signing...' : 'Sign'}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm signature</DialogTitle>
              <DialogDescription>
                Are you sure you want to sign this document?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" size="sm" disabled={isUpdating}>
                  Cancel
                </Button>
              </DialogClose>
              <Button
                size="sm"
                onClick={() => {
                  updateStatus({ id: document.id, status: 'signed' })
                  setIsSignOpen(false)
                }}
                disabled={isUpdating}
              >
                {isUpdating ? 'Signing...' : 'Sign'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogTrigger asChild>
          <Button size="sm" variant="destructive" disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this document? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" size="sm" disabled={isDeleting}>
                Cancel
              </Button>
            </DialogClose>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => {
                deleteDocument(document.id)
                setIsDeleteOpen(false)
              }}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
