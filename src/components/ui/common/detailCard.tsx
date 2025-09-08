import { cn } from '@/lib/utils'
import CardBorder from '../card/cardBorder'

interface DetailCardProps {
  title?: string
  icon?: any
  badge?: any
  children: any
  actionButtons?: any
  className?: string
}

const DetailCard = ({ title, icon, badge, children, actionButtons, className }: DetailCardProps) => {
  return (
    <CardBorder className={cn('w-full flex flex-col gap-6 bg-greyscale-0', className)}>
      {(title || actionButtons) && (
        <div className='flex items-center justify-between'>
          {title && (
            <div className='flex items-center gap-2'>
              {icon}
              <span className='plabs-title-medium-16 text-greyscale-10'>{title}</span>
              {badge}
            </div>
          )}
          {actionButtons && <div className='flex items-center gap-2'>{actionButtons}</div>}
        </div>
      )}

      {children}
    </CardBorder>
  )
}

export default DetailCard
