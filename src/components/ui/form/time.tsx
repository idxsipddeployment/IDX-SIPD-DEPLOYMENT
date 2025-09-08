import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TimeProps extends React.InputHTMLAttributes<HTMLInputElement> {
  span?: string
  isGrid?: boolean
}

const Time = React.forwardRef<HTMLInputElement, TimeProps>(
  ({ className, 'aria-invalid': ariaInvalid, disabled, ...props }, ref) => {
    return (
      <input
        type='time'
        className={cn(
          'form-input flex h-10 w-full rounded-md border border-greyscale-2 px-3 py-2 text-sm focus-visible:ring-0 disabled:cursor-not-allowed disabled:text-greyscale-7 appearance-none',
          disabled ? 'bg-greyscale-2' : 'bg-greyscale-0',
          [ariaInvalid && 'error', className],
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Time.displayName = 'Time'

export { Time }
