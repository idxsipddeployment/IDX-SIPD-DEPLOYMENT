import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import ManualForm from '../manualForm'
import PdfViewer from '@/components/ui/pdf/PdfViewer'

const DUMMY_DATA = {
  id: 1,
  manual_name: 'How to generate invoice',
  description: 'Step-by-step on creating a new invoice: selecting customer, item/service, dates, taxes, and saving.',
  attachment: { name: 'manualbook_Billing_generate_invoice.pdf' },
}

const ManualBillingDetail = () => {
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
            Edit Manual Book
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Manual Book'
            description='The manual book will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Manual Book
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Billing Manual Book Details'
      icon={<Icons.Bookmark2 className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <ManualForm
        title='Billing Manual Book Information'
        onSave={() => {}}
        onCancel={() => setIsEdit(false)}
        isLoading={false}
        isSubmitting={false}
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
      />
      {DUMMY_DATA.attachment && <PdfViewer file='/Lorem_ipsum.pdf' />}
    </DetailCard>
  )
}

export default ManualBillingDetail
