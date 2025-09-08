import { useForm } from 'react-hook-form'
import { useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import PdfViewer from '@/components/ui/pdf/PdfViewer'

interface DocumentFormData {
  documentName: string
  licenseeName: string
  type: string
  folder: string
  createdDate: string
  createdTime: string
  clmsStatus: string
  status: string
}

export const DocumentDetailInfo = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)
  const [numPages, setNumPages] = useState<number>(1)
  const [pageNumber, setPageNumber] = useState<number>(1)

  const documentForm = useForm<DocumentFormData>({
    defaultValues: {
      documentName: 'KTP Elisa.pdf',
      licenseeName: 'PT Bank Central Asia TBK',
      type: 'Agreement',
      folder: 'Personal Document',
      createdDate: '09 August 2024',
      createdTime: '12:40:28',
      clmsStatus: 'Under Review',
      status: 'Active',
    },
  })

  const handleEditDocument = () => {
    setIsEditing(!isEditing)
  }

  const handleDocumentSubmit = async (data: DocumentFormData) => {
    console.log('Document data:', data)
  }

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages)
    setPageNumber(1)
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Header */}

      <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
        {/* Header */}
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Document Details</div>
            <Badge status='done'>Active</Badge>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              className='btn-outline-greyscale btn-sm'
              icon={<Icons.Edit2 className='w-4 h-4' />}
              onClick={handleEditDocument}
            >
              {isEditing ? 'Cancel Edit' : 'Edit Document'}
            </Button>
            <DeleteDialog
              isOpen={openDelete}
              onOpen={() => setOpenDelete(true)}
              onClose={() => setOpenDelete(false)}
              onSubmit={() => {
                setOpenDelete(false)
                alert('Document deleted!')
              }}
              title='Delete Document'
              description={`Are you sure you want to delete "${documentForm.getValues(
                'documentName',
              )}"? This action cannot be undone.`}
            >
              Delete Document
            </DeleteDialog>
          </div>
        </div>

        {/* Form */}
        <Form form={documentForm} onSave={handleDocumentSubmit}>
          <FormAccordion title='Document Information'>
            <div className='flex flex-col gap-4'>
              {/* Document Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The name of the document'>Document Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='documentName'
                    disabled={!isEditing}
                    className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                  />
                </div>
              </div>

              {/* Licensee Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The name of the licensee'>Licensee Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='licenseeName'
                    disabled={!isEditing}
                    className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                  />
                </div>
              </div>

              {/* Type */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The type of document'>Type</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='type'
                    disabled={!isEditing}
                    className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                  />
                </div>
              </div>

              {/* Folder */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The folder where document is stored'>Folder</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='folder'
                    disabled={!isEditing}
                    className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                  />
                </div>
              </div>

              {/* Created Date & Time */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='When the document was created'>Created Date & Time</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <div className='flex gap-2 w-full'>
                    <Form.Calendar
                      name='createdDate'
                      placeholder='Select Date'
                      disabled={!isEditing}
                      className='flex-1'
                    />
                    <Form.Time name='createdTime' placeholder='Select Time' disabled={!isEditing} className='flex-1' />
                  </div>
                </div>
              </div>

              {/* CLAS Status */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The CLAS status of the document'>CLAS Status</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='clmsStatus'
                    disabled={!isEditing}
                    className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                  />
                </div>
              </div>

              {/* Status */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The current status of the document'>Status</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='status'
                    disabled={!isEditing}
                    className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                  />
                </div>
              </div>

              {/* File */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='The document file'>File</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <div className='w-full p-8 border-2 border-dashed border-greyscale-4 rounded-lg flex flex-col items-center justify-center gap-2 bg-greyscale-1'>
                    <Icons.FileClip className='w-8 h-8 text-brand' />
                    <span className='text-sm text-greyscale-6'>KTP Elisa.pdf</span>
                  </div>
                </div>
              </div>

              {/* PDF Viewer Placeholder replaced with PDF Reader */}
              <PdfViewer file='/Lorem_ipsum.pdf' />

              {/* Buttons */}
              <div className='flex items-center justify-center gap-3 mt-4'>
                {isEditing && (
                  <>
                    <Form.Button
                      type='button'
                      className='w-full max-w-40 btn-outline-brand btn-sm'
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Form.Button>
                    <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
                      Save Changes
                    </Form.Button>
                  </>
                )}
              </div>
            </div>
          </FormAccordion>
        </Form>
      </CardBorder>
    </div>
  )
}
