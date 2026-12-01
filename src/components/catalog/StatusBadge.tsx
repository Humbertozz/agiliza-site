import type { Status } from '../../domain/types.ts'
import { STATUS_LABEL } from '../../domain/types.ts'

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`status status-${status}`}>{STATUS_LABEL[status]}</span>
}
