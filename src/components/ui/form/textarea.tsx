import * as React from 'react'

import { cn } from '@/lib/utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, 'aria-invalid': ariaInvalid, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'form-textarea flex min-h-[80px] w-full rounded-md border border-greyscale-2 bg-greyscale-0 px-3 py-2 text-sm focus-visible:ring-0 disabled:cursor-not-allowed disabled:text-greyscale-7',
          [ariaInvalid && 'error', className],
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Textarea.displayName = 'Textarea'

export { Textarea }
