import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import LicenseeInquiryForm from './licenseeInquiryForm'
import InquryLog from '../inquryLog'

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

const LicenseeInquiryDetail = () => {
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
            Edit Licensee Inquiry
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Licensee Inquiry'
            description='The licensee inquiry will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Licensee Inquiry
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Licensee Inquiry Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <LicenseeInquiryForm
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

export default LicenseeInquiryDetail
