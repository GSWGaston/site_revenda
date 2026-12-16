import { STATUS } from '../lib/utils.js'

export default function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{STATUS[status]}</span>
}
