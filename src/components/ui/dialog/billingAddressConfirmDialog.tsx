import { Button } from '../button/button'
import { Dialog } from '.'

export interface BillingAddressConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (useCompanyData: boolean) => void
  disabled?: boolean
}

const BillingAddressConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  disabled = false,
}: BillingAddressConfirmDialogProps) => {
  const handleNo = () => {
    onConfirm(false)
    onClose()
  }

  const handleYes = () => {
    onConfirm(true)
    onClose()
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onClose}
      title='Billing & Address?'
      description='Do you want to use those data from your company address for Billing & Address?'
      footer={
        <div className='flex gap-3 w-full'>
          <Button className='btn-outline-greyscale w-full h-12' onClick={handleNo} disabled={disabled}>
            No
          </Button>
          <Button className='btn-brand w-full h-12' onClick={handleYes} disabled={disabled}>
            Yes
          </Button>
        </div>
      }
    />
  )
}

export default BillingAddressConfirmDialog
