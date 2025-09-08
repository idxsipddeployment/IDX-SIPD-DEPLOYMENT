// import { useState } from 'react'
import { Button } from './button'
// import ExportDialog from '../dialog/exportDialog'

const Export = () => {
  // const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)

  return (
    <>
      <Button
        icon='download'
        className='btn-outline-greyscale btn-sm'
        iconPosition='left'
        // onClick={() => setIsExportDialogOpen(true)}
      >
        Export
      </Button>
      {/* <ExportDialog isOpen={isExportDialogOpen} onClose={() => setIsExportDialogOpen(false)} onSubmit={() => {}} /> */}
    </>
  )
}

export default Export
