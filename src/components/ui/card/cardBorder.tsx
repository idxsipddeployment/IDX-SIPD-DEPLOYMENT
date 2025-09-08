import { cn } from '@/lib/utils'
import { Card } from './card'

const CardBorder = (props: React.HTMLAttributes<HTMLDivElement>) => {
  const { children, className, ...rest } = props

  return (
    <Card className={cn('border border-greyscale-3 p-6 rounded-xl shadow-none', className)} {...rest}>
      {children}
    </Card>
  )
}

export default CardBorder
