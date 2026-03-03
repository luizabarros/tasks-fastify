import { CreateDocumentDialog } from '@/components/documents/create-document-dialog'
import { DocumentTable } from '@/components/documents/document-table'

export default function Home() {
  return (
    <main className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Documents</h1>
        <CreateDocumentDialog />
      </div>
      <DocumentTable />
    </main>
  )
}