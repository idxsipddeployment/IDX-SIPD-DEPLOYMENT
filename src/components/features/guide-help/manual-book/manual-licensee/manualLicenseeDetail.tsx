import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import ManualForm from '../manualForm'

const DUMMY_DATA = {
  id: 1,
  manual_name: 'How to Add a New Product',
  description: 'Step-by-step on creating a new product',
  attachment: {
    name: 'manualbook_product_generate_invoice.pdf',
    url: '/dummy/manualbook_product_generate_invoice.pdf',
  },
}

const ManualLicenseeDetail = () => {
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
      title='Licensee Manual Book Details'
      icon={<Icons.Bookmark2 className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <ManualForm
        title='Licensee Manual Book Information'
        onSave={() => {}}
        onCancel={() => setIsEdit(false)}
        isLoading={false}
        isSubmitting={false}
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
      />
    </DetailCard>
  )
}

export default ManualLicenseeDetail
