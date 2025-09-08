import { getStatusClassName, StatusType } from '@/utils/statusColors'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: StatusType | 'custom'
  status?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const Badge = ({ children, variant = 'neutral', status, className, size = 'md' }: BadgeProps) => {
  const getVariantClass = () => {
    if (status) {
      return getStatusClassName(status)
    }

    switch (variant) {
      case 'success':
        return 'badge-green'
      case 'warning':
        return 'badge-yellow'
      case 'danger':
        return 'badge-red'
      case 'info':
        return 'badge-blue'
      case 'neutral':
        return 'badge-grey'
      default:
        return 'badge-grey'
    }
  }

  const getSizeClass = () => {
    switch (size) {
      case 'sm':
        return 'badge-sm'
      case 'lg':
        return 'badge-lg'
      default:
        return ''
    }
  }

  return <span className={cn('badge', getVariantClass(), getSizeClass(), className)}>{children}</span>
}

export default Badge
