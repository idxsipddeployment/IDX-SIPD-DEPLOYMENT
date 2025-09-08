import { useState } from 'react'
import { Button } from '../button/button'
import { Dialog } from '.'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'

export interface DeclineDialogProps {
  isOpen: boolean
  onClose: () => void
  onDecline: (data: { notes: string }) => void
  isLoading?: boolean
  title?: string
  description?: string
}

const DeclineDialog = ({
  isOpen,
  onClose,
  onDecline,
  isLoading = false,
  title = 'Declined',
  description = 'Are you sure you want to decline? This action cannot be undone.',
}: DeclineDialogProps) => {
  const form = useForm({
    defaultValues: { notes: '' },
  })

  const handleSubmit = (data: any) => {
    onDecline({ notes: data.notes.trim() })
    form.reset()
  }

  const handleCancel = () => {
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose} title={title} description={description} className='max-w-[400px]'>
      <Form form={form} onSave={handleSubmit} isLoading={isLoading}>
        <div className='space-y-4'>
          <div>
            <label className='plabs-body-medium-14 text-greyscale-9 mb-2 block'>Notes</label>
            <Form.Textarea
              name='notes'
              placeholder='Add Notes Here'
              rows={4}
              className='w-full'
              tooltip='Provide additional notes or reasons for decline'
            />
          </div>
          <div className='flex gap-3'>
            <Button
              type='button'
              onClick={handleCancel}
              className='flex-1 btn-outline-brand btn-sm'
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Form.Button className='flex-1 bg-red-600 hover:bg-red-700 text-white btn-sm' type='submit'>
              Declined
            </Form.Button>
          </div>
        </div>
      </Form>
    </Dialog>
  )
}

export default DeclineDialog
