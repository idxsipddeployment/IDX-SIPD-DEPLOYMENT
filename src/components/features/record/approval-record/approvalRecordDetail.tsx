import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import ApprovalRecordForm from './approvalRecordForm'
import InquiryLog from '../inquryLog'

const DUMMY_DATA = {
  id: 1,
  ticketNumber: '#00125',
  company: 'PT Bank Central Asia',
  picName: 'Dimas Adhikoro',
  position: 'Sales Manager',
  picPhone: '081234567890',
  email: 'dimas@bca.co.id',
  approvalType: 'Others',
  period: '1 Januari 2023 - 1 Januari 2024',
  dataSource: 'PT RTI Infokom',
  submitDate: '08 August 2024',
  picIdx: 'Dimas',
  letterFile: 'letterofrequest.pdf',
  submitTime: '10:00',
}

const ApprovalRecordDetail = () => {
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
            Edit Approval Record
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Distribution Method'
            description='The distribution method will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Approval Record
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Approval Record Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <ApprovalRecordForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && <InquiryLog />}
    </>
  )
}

export default ApprovalRecordDetail
