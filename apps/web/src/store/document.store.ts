import { create } from 'zustand'

interface DocumentStore {
  selectedDocumentId: string | null
  isCreateDialogOpen: boolean
  setSelectedDocumentId: (id: string | null) => void
  setIsCreateDialogOpen: (open: boolean) => void
}

export const useDocumentStore = create<DocumentStore>((set) => ({
  selectedDocumentId: null,
  isCreateDialogOpen: false,
  setSelectedDocumentId: (id) => set({ selectedDocumentId: id }),
  setIsCreateDialogOpen: (open) => set({ isCreateDialogOpen: open }),
}))