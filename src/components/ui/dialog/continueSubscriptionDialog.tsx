import { useForm } from 'react-hook-form'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog'
import { Button } from '../button/button'
import Form from '../form'

interface ContinueSubscriptionDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: ContinueSubscriptionFormData) => void
  isLoading?: boolean
  productName?: string
}

interface ContinueSubscriptionFormData {
  continueDate: File | null
  notes: string
  agree: string[]
}

const ContinueSubscriptionDialog = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
  productName = 'Product',
}: ContinueSubscriptionDialogProps) => {
  const form = useForm<ContinueSubscriptionFormData>({
    defaultValues: {
      continueDate: null,
      notes: '',
      agree: [],
    },
  })

  const handleSubmit = (data: ContinueSubscriptionFormData) => {
    onSubmit(data)
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className='max-w-2xl'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>Continue Subscription</DialogTitle>
          <DialogDescription>Are you sure you want to continue this license? </DialogDescription>
        </DialogHeader>

        <div className='space-y-6'>
          {/* Form */}
          <Form form={form} onSave={handleSubmit}>
            <div className='space-y-4'>
              <Form.Upload
                label='Request Subscription Letter'
                name='continueDate'
                className='w-full'
                required
                maxSize={5 * 1024 * 1024}
              />
              <Form.Textarea
                label='Notes'
                name='notes'
                className='w-full'
                rows={4}
                placeholder='Enter your notes here...'
              />
              <Form.Checkbox
                name='agree'
                required
                options={[{ label: 'I agree to the terms and conditions', value: 'agree' }]}
              />
            </div>
          </Form>

          {/* Action Buttons */}
          <div className='flex items-center gap-3'>
            <Button onClick={handleClose} className='w-full btn-outline-greyscale btn-sm' disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={form.handleSubmit(handleSubmit)} className='w-full btn-brand btn-sm' disabled={isLoading}>
              {isLoading ? 'Processing...' : 'Continue Subscription'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ContinueSubscriptionDialog
