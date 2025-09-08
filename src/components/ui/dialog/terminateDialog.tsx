import { Button } from '../button/button'
import { Dialog } from '.'

export type TerminationType = 'licensee' | 'product'

export interface TerminateDialogProps {
  isOpen: boolean
  disabled?: boolean
  onClose: () => void
  onSubmit: () => void
  type?: TerminationType
  title?: string
  description?: string
  itemName?: string
  customIcon?: React.ReactNode
}

const TerminateDialog = (props: TerminateDialogProps) => {
  const { isOpen, onClose, onSubmit, disabled, type = 'licensee', title, description, itemName } = props

  // Dynamic content based on type
  const getDefaultTitle = () => {
    switch (type) {
      case 'product':
        return 'Terminate Product'
      case 'licensee':
      default:
        return 'Terminate Licensee'
    }
  }

  const getDefaultDescription = () => {
    const itemType = type === 'product' ? 'product' : 'licensee'
    const actionText = type === 'product' ? 'deactivated' : 'terminated'

    return `Are you sure you want to terminate this ${itemType}? ${
      itemName ? `"${itemName}" will be ${actionText} and ` : ''
    }All of the data will be permanently removed from our servers forever. This action cannot be undone.`
  }

  const getButtonText = () => {
    switch (type) {
      case 'product':
        return 'Terminate Product'
      case 'licensee':
      default:
        return 'Terminate Licensee'
    }
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onClose}
      title={title ?? getDefaultTitle()}
      description={description ?? getDefaultDescription()}
      footer={
        <div className='flex gap-4 w-full'>
          <Button className='btn-outline-greyscale w-full h-12' onClick={onClose} disabled={disabled}>
            Cancel
          </Button>
          <Button className='btn-red w-full h-12' onClick={onSubmit} disabled={disabled}>
            {getButtonText()}
          </Button>
        </div>
      }
    />
  )
}

export default TerminateDialog
