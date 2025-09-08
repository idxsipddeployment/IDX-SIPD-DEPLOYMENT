import { getStatusClassName } from '@/utils/statusColors'

interface StatusProps {
  value: string
  className?: string
}

const Status = ({ value, className }: StatusProps) => {
  if (!value) {
    return <span className='badge badge-grey'>-</span>
  }

  const statusClassName = getStatusClassName(value)

  return <span className={`badge !whitespace-nowrap ${statusClassName} ${className ?? ''}`}>{value}</span>
}

export default Status
