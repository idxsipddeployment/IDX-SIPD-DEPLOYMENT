import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import InquirySalesPipelineRecordForm from './inquirySalesPipelineRecordForm'
import InquryLog from '../inquryLog'
import Badge from '@/components/ui/badge'

const DUMMY_DATA = {
  id: 1,
  ticketNumber: '#00125',
  name: 'Dimas Adhikoro',
  company: 'PT. BCA',
  type: 'Administrative',
  domicile: 'Jakarta',
  email: 'dimas@bca.co.id',
  submitDate: '08 August 2024',
  messages: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
  picIdx: 'Dimas Adhikoro',
}

const InquirySalesPipelineRecordDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [status, setStatus] = useState<string>('New Record')

  // Badge variant mapping
  const statusBadge = {
    'New Record': <Badge variant='info'>New Record</Badge>,
    'On Progress': <Badge variant='warning'>On Progress</Badge>,
    Completed: <Badge variant='success'>Completed</Badge>,
    Cancel: <Badge variant='danger'>Cancel</Badge>,
    Spam: <Badge variant='custom'>Spam</Badge>,
  }[status]

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          {/* <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Inquiry Sales Pipeline Record
          </Button> */}
          {/* Status-based action buttons */}
          {status === 'New Record' && (
            <>
              <Button className='btn-outline-red btn-sm' onClick={() => setStatus('Spam')}>
                Move to Spam
              </Button>
              <Button className='btn-green btn-sm' onClick={() => setStatus('On Progress')}>
                Move to On Progress
              </Button>
            </>
          )}
          {status === 'On Progress' && (
            <>
              <Button className='btn-outline-red btn-sm' onClick={() => setStatus('Cancel')}>
                Move to Cancel
              </Button>
              <Button className='btn-green btn-sm' onClick={() => setStatus('New Record')}>
                Move to Sales Pipeline
              </Button>
              <Button className='btn-green btn-sm' onClick={() => setStatus('Completed')}>
                Move to Completed
              </Button>
            </>
          )}
          {/* <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Inquiry Sales Pipeline Record'
            description='The inquiry sales pipeline record will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Inquiry Sales Pipeline Record
          </DeleteDialog> */}
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Inquiry Sales Pipeline Record Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
        badge={statusBadge}
      >
        <InquirySalesPipelineRecordForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && <InquryLog />}
    </>
  )
}

export default InquirySalesPipelineRecordDetail
