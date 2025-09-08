import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog/dialog'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'

interface ChangePasswordFormData {
  newPassword: string
  confirmPassword: string
}

interface ChangePasswordDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: ChangePasswordFormData) => void
  isLoading?: boolean
}

const ChangePasswordDialog = ({ isOpen, onClose, onSubmit, isLoading = false }: ChangePasswordDialogProps) => {
  const form = useForm<ChangePasswordFormData>({
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  })

  const handleSubmit = (data: ChangePasswordFormData) => {
    if (data.newPassword !== data.confirmPassword) {
      alert('New password and confirm password do not match')
      return
    }
    onSubmit(data)
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className='max-w-md'>
        <DialogHeader>
          <DialogTitle>Change Password</DialogTitle>
          <DialogDescription>Fill the field below to change password</DialogDescription>
        </DialogHeader>

        <Form form={form} onSave={handleSubmit}>
          <div className='space-y-4'>
            {/* New Password */}
            <div className='space-y-2'>
              <Form.Label>New Password</Form.Label>
              <Form.Input
                name='newPassword'
                type='password'
                placeholder='Enter New Password'
                className='w-full'
                required
              />
            </div>

            {/* Confirm Password */}
            <div className='space-y-2'>
              <Form.Label>Confirm Password</Form.Label>
              <Form.Input
                name='confirmPassword'
                type='password'
                placeholder='Confirm New Password'
                className='w-full'
                required
              />
            </div>

            {/* Buttons */}
            <div className='flex items-center gap-3 pt-4'>
              <Button
                type='button'
                onClick={handleClose}
                className='w-full btn-outline-greyscale btn-sm'
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type='submit' className='w-full btn-brand btn-sm' disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Submit'}
              </Button>
            </div>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default ChangePasswordDialog
