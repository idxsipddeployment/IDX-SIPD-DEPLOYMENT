import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog/dialog'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'

interface RejectOrderDialogProps {
  isOpen: boolean
  onClose: () => void
  onFullyReject: () => void
  onRejectWithNotes: (data: { notes: string }) => void
  title?: string
  description?: string
}

const RejectOrderDialog = ({
  isOpen,
  onClose,
  onFullyReject,
  onRejectWithNotes,
  title = 'Reject Order',
  description = 'Are you sure you want to rejected this order?',
}: RejectOrderDialogProps) => {
  const [notes, setNotes] = useState('')
  const form = useForm({ defaultValues: { notes: '' } })

  const handleFullyReject = () => {
    onFullyReject()
    setNotes('')
    form.reset()
  }

  const handleRejectWithNotes = (data: { notes: string }) => {
    onRejectWithNotes(data)
    setNotes('')
    form.reset()
  }

  const handleClose = () => {
    setNotes('')
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='text-lg font-semibold text-greyscale-8'>{title}</DialogTitle>
        </DialogHeader>

        <div className='flex flex-col gap-4'>
          <p className='text-sm text-greyscale-6'>{description}</p>

          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-greyscale-7'>Notes</label>
            <textarea
              placeholder='Add Notes Here'
              className='w-full h-24 px-3 py-2 border border-greyscale-3 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent'
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className='flex items-center justify-between gap-3 pt-4'>
            <button
              type='button'
              onClick={handleClose}
              className='text-sm text-greyscale-7 hover:text-greyscale-8 transition-colors'
            >
              Cancel
            </button>

            <div className='flex gap-2'>
              <Button type='button' className='btn-red btn-sm' onClick={handleFullyReject}>
                Fully Rejected
              </Button>

              <Button
                type='button'
                className='btn-red btn-sm'
                onClick={() => handleRejectWithNotes({ notes })}
                disabled={!notes.trim()}
              >
                Rejected with Notes
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default RejectOrderDialog
