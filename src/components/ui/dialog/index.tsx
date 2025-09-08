import * as React from 'react'
import {
  Dialog as RadixDialog,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogFooter,
} from './dialog' // adjust path as needed
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: any
  children?: React.ReactNode
  footer?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  icon,
  className,
}) => {
  return (
    <RadixDialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent className={cn('max-w-[600px]', className)}>
          <div className='flex flex-col items-center gap-1'>
            {icon}
            {title && (
              <DialogTitle
                className={cn('plabs-title-medium-20 font-semibold leading-none tracking-tight text-center')}
              >
                {title}
              </DialogTitle>
            )}
            {description && (
              <DialogDescription className={cn('plabs-body-regular-14 text-muted-foreground text-center')}>
                {description}
              </DialogDescription>
            )}
          </div>
          <div>{children}</div>
          {footer && <DialogFooter>{footer}</DialogFooter>}
          <DialogClose
            className={cn(
              'absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none',
              'data-[state=open]:bg-accent data-[state=open]:text-muted-foreground',
            )}
          >
            <X className='h-4 w-4' />
            <span className='sr-only'>Close</span>
          </DialogClose>
        </DialogContent>
      </DialogPortal>
    </RadixDialog>
  )
}

export { default as ReviewLogDialog } from './reviewLogDialog'
export { default as ContinueSubscriptionDialog } from './continueSubscriptionDialog'
export { default as ChangeBillingAddressDialog } from './changeBillingAddressDialog'
export { default as ChangePasswordDialog } from './changePasswordDialog'

export default Dialog
