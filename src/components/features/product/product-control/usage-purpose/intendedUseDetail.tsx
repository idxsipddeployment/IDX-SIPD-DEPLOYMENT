import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import IntendedUseForm from './intendedeUseForm'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  id: 1,
  usage_purpose_detail: 'Category 3',
  intended_use_name: 'Index Creation',
  intended_use_status: true,
  price_configuration: true,
}

const IntendedUseDetail = () => {
  const router = useRouter()
  const { id, useId } = router.query

  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      <Button
        className='btn-brand btn-sm whitespace-nowrap'
        icon='plus'
        href={`/product/product-control/usage-purpose/${id}/intended-use/${useId}/add-tier`}
      >
        Add New Tier
      </Button>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Intended Use Details
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Intended Use Details'
            description='The intended use details will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Intended Use Details
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Intended Use Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <IntendedUseForm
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

export default IntendedUseDetail
