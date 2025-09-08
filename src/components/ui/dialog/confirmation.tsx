import { Card } from '../card/card'
import { Button } from '../button/button'
import { Dialog } from '.'

export interface ConfirmationDialogProps {
  isOpen: boolean
  disabled?: boolean
  onClose: () => void
  onSubmit: () => void
}

const ConfirmationDialog = ({ isOpen, disabled = false, onClose, onSubmit }: ConfirmationDialogProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={onClose}
      title='Delete Payment'
      description='Are you sure you want to delete this payment?'
      footer={
        <div className='flex gap-6 w-full'>
          <Button className='btn-outline-blue w-full' onClick={onClose} disabled={disabled}>
            Cancel
          </Button>
          <Button className='btn-red w-full' onClick={onSubmit} disabled={disabled}>
            Delete
          </Button>
        </div>
      }
    >
      {/* Optionally wrap additional content in a Card if needed */}
      <Card className='p-4'>{/* Additional content can go here if needed */}</Card>
    </Dialog>
  )
}

export default ConfirmationDialog
