import { useState } from 'react'
import { Button } from '../button/button'
import { Dialog } from '.'
import { Upload } from '@/components/ui/form/upload'
import { FormProvider, useForm } from 'react-hook-form'

export interface ImportDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (file: File) => void
  title?: string
  description?: string
  maxFileSize?: number
  acceptedFileTypes?: string
}

const ImportDialog = ({
  isOpen,
  onClose,
  onSubmit,
  title = 'Import Data',
  description = 'Select your files or drag & drop below',
  maxFileSize = 5 * 1024 * 1024, // 5MB
  acceptedFileTypes = '.csv,.xlsx,.xls',
}: ImportDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const methods = useForm()

  const handleFileChange = (file: File | File[] | null | undefined) => {
    if (file instanceof File) {
      setSelectedFile(file)
    } else if (Array.isArray(file) && file.length > 0) {
      setSelectedFile(file[0])
    } else {
      setSelectedFile(null)
    }
  }

  const handleSubmit = () => {
    if (selectedFile) {
      onSubmit(selectedFile)
      setSelectedFile(null)
      onClose()
    }
  }

  const handleCancel = () => {
    setSelectedFile(null)
    onClose()
  }

  // Convert file extension string to Accept object
  const acceptObject = acceptedFileTypes.split(',').reduce((acc, ext) => {
    const trimmed = ext.trim()
    if (trimmed === '.csv') {
      acc['text/csv'] = ['.csv']
    } else if (trimmed === '.xlsx') {
      acc['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'] = ['.xlsx']
    } else if (trimmed === '.xls') {
      acc['application/vnd.ms-excel'] = ['.xls']
    }
    return acc
  }, {} as Record<string, string[]>)

  return (
    <Dialog open={isOpen} onOpenChange={onClose} title={title} description={description}>
      <FormProvider {...methods}>
        <div className='space-y-6'>
          {/* File Upload Component */}
          <Upload
            maxFiles={1}
            maxSize={maxFileSize}
            accept={acceptObject}
            onChange={handleFileChange}
            placeholder='Click to upload or drag & drop'
            isServerUpload={false}
          />

          {/* Action Buttons */}
          <div className='flex gap-3 w-full'>
            <Button className='btn-outline-greyscale flex-1' onClick={handleCancel}>
              Cancel
            </Button>
            <Button className='btn-red flex-1' onClick={handleSubmit} disabled={!selectedFile}>
              Submit
            </Button>
          </div>
        </div>
      </FormProvider>
    </Dialog>
  )
}

export default ImportDialog
