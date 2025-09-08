import { useState } from 'react'
import { Button } from '@/components/ui/button/button'
import { Dialog } from '@/components/ui/dialog'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'

interface TerminateProductDialogProps {
  isOpen: boolean
  onClose: () => void
  onTerminate: (data: { attachment?: File; notes: string }) => void
  productName?: string
  isLoading?: boolean
}

const TerminateProductDialog = ({
  isOpen,
  onClose,
  onTerminate,
  productName,
  isLoading = false,
}: TerminateProductDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const form = useForm({
    defaultValues: {
      notes: '',
    },
  })

  const handleFileChange = (file: File | File[] | null | undefined) => {
    if (file instanceof File) {
      setSelectedFile(file)
    } else if (Array.isArray(file) && file.length > 0) {
      setSelectedFile(file[0])
    } else {
      setSelectedFile(null)
    }
  }

  const handleSubmit = (data: any) => {
    onTerminate({
      attachment: selectedFile || undefined,
      notes: data.notes.trim(),
    })

    // Reset form
    setSelectedFile(null)
    form.reset()
  }

  const handleCancel = () => {
    // Reset form
    setSelectedFile(null)
    form.reset()
    onClose()
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onClose}
      title='Terminate Products'
      description='Are you sure you want to terminate products? All of the data will be permanently removed from our servers forever. This action cannot be undone.'
    >
      <Form form={form} onSave={handleSubmit} isLoading={isLoading}>
        <div className='space-y-6'>
          {/* Attachment Section */}
          <div>
            <label className='plabs-body-medium-14 text-greyscale-9 mb-3 block'>Attachment</label>
            <Form.Upload
              name='attachment'
              maxSize={5 * 1024 * 1024} // 5MB
              onChange={handleFileChange}
              placeholder='Click to browse or drag & drop'
              className='w-full'
              tooltip='Upload supporting documents for termination'
            />
            <p className='plabs-body-regular-12 text-greyscale-6 mt-1'>Maximum file size 5 mb.</p>
          </div>

          {/* Notes Section */}
          <div>
            <label className='plabs-body-medium-14 text-greyscale-9 mb-3 block'>Notes</label>
            <Form.Textarea
              name='notes'
              placeholder='Add Notes Here'
              rows={4}
              className='w-full'
              tooltip='Provide additional notes or reasons for termination'
            />
          </div>

          {/* Action Buttons */}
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
              Terminate
            </Form.Button>
          </div>
        </div>
      </Form>
    </Dialog>
  )
}

export default TerminateProductDialog
