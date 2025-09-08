import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import InternalInquiryForm from './internalInquiryForm'
import InquryLog from '../inquryLog'

const DUMMY_DATA = {
  id: 1,
  ticketNumber: '#00125',
  picName: 'Dimas Adhikoro',
  role: 'Sales Manager',
  division: 'Sales',
  email: 'dimas@bca.co.id',
  approvalEmail: 'dimas@bca.co.id',
  submitDate: '08 August 2024',
  submitTime: '10:00',
  messages: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
  picIdx: 'Dimas Adhikoro',
}

const InternalInquriyDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Internal Inquiry
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Internal Inquiry'
            description='The internal inquiry will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Internal Inquiry
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Internal Inquiry Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <InternalInquiryForm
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

export default InternalInquriyDetail
