import { useState } from 'react'
import { Button } from '../button/button'
import { Dialog } from '.'
import { Icons } from '../icons'

export interface ExportDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (filename: string) => void
  title?: string
  defaultFilename?: string
}

const ExportDialog = ({
  isOpen,
  onClose,
  onSubmit,
  title = 'Export Billing Invoice',
  defaultFilename = 'dataExport.xlsx',
}: ExportDialogProps) => {
  const [filename, setFilename] = useState(defaultFilename)

  const handleExport = () => {
    if (filename.trim()) {
      onSubmit(filename.trim())
      onClose()
    }
  }

  const handleCancel = () => {
    setFilename(defaultFilename)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose} title={title}>
      <div className='space-y-6'>
        {/* File Preview Section */}
        <div className='w-full'>
          <label className='plabs-body-medium-14 text-greyscale-8 mb-2 block'>File :</label>
          <div className='border-2 border-dashed border-greyscale-3 p-8 rounded-lg bg-greyscale-0'>
            <div className='flex flex-col items-center justify-center text-center'>
              <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3'>
                <Icons.File className='w-6 h-6 text-green-600' />
              </div>
              <span className='plabs-body-medium-14 text-greyscale-8'>{filename}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className='flex gap-3 w-full'>
          <Button className='btn-outline-greyscale flex-1' onClick={handleCancel}>
            Cancel
          </Button>
          <Button className='btn-red flex-1' onClick={handleExport} disabled={!filename.trim()}>
            Export
          </Button>
        </div>
      </div>
    </Dialog>
  )
}

export default ExportDialog
