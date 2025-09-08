import { Button } from '../button/button'
import { Dialog } from '.'
import { Icons } from '../icons'
import { cn } from '@/lib/utils'

export interface DeleteDialog {
  isOpen: boolean
  disabled?: boolean
  onClose: () => void
  onOpen: () => void
  onSubmit: () => void
  children: any
  title?: string
  description?: string
  className?: string
}

const DeleteDialog = (props: DeleteDialog) => {
  const { isOpen, onClose, onOpen, onSubmit, disabled, children, title, description, className } = props

  return (
    <>
      <Button
        icon='trash'
        className={cn(className ?? 'btn-brand btn-sm whitespace-nowrap')}
        onClick={onOpen}
        disabled={disabled}
      >
        {children}
      </Button>
      <Dialog
        open={isOpen}
        onOpenChange={onClose}
        title={title ?? 'Delete Confirmation'}
        description={
          description ??
          'The data that has been entered will be permanently deleted, this action cannot be recovered. Continue this action?'
        }
        icon={
          <div className='h-10 w-10 flex items-center justify-center bg-red-1 rounded-full text-red mb-2'>
            <Icons.TriangleAlert className='w-5 h-5' />
          </div>
        }
        footer={
          <div className='flex gap-6 w-full'>
            <Button className='btn-outline-main w-full h-10' onClick={onClose} disabled={disabled}>
              Cancel
            </Button>
            <Button className='btn-brand w-full h-10' onClick={onSubmit} disabled={disabled} isLoading={disabled}>
              Delete
            </Button>
          </div>
        }
      ></Dialog>
    </>
  )
}

export default DeleteDialog
