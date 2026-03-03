'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { DocumentForm } from './document-form'
import { useDocumentStore } from '@/store/document.store'

export function CreateDocumentDialog() {
  const isOpen = useDocumentStore((s) => s.isCreateDialogOpen)
  const setIsOpen = useDocumentStore((s) => s.setIsCreateDialogOpen)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>New Document</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Document</DialogTitle>
        </DialogHeader>
        <DocumentForm />
      </DialogContent>
    </Dialog>
  )
}