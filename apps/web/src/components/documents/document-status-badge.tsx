import { Badge } from '@/components/ui/badge'
import type { DocumentStatus } from '@/services/document.service'

interface Props {
  status: DocumentStatus
}

export function DocumentStatusBadge({ status }: Props) {
  return (
    <Badge variant={status === 'signed' ? 'default' : 'secondary'}>
      {status}
    </Badge>
  )
}