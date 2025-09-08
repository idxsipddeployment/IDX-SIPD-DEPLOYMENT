import { useState } from 'react'
import { Button } from './button'
import ImportDialog from '../dialog/importDialog'

const Import = () => {
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false)

  return (
    <>
      <Button
        icon='upload'
        className='btn-outline-greyscale btn-sm'
        iconPosition='left'
        onClick={() => setIsImportDialogOpen(true)}
      >
        Import
      </Button>
      <ImportDialog isOpen={isImportDialogOpen} onClose={() => setIsImportDialogOpen(false)} onSubmit={() => {}} />
    </>
  )
}

export default Import
