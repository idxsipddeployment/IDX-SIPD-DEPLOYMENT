import { cn } from '@/lib/utils'

const Text = ({ className = '', type, value, ...rest }: { className?: string; type?: any; value?: any }) => {
  return (
    <div className={cn('flex items-center w-full plabs-title-medium-14 text-greyscale-8', className)} {...rest}>
      {value}
    </div>
  )
}

export default Text
