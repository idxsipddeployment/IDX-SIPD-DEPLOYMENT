import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import UsagePurposeForm from './usagePurposeForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  id: 1,
  usage_purpose_name: 'Non Display',
  usage_purpose_status: true,
  data_source_status: true,
}

const UsagePurposeDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      <Button
        className='btn-brand btn-sm whitespace-nowrap'
        icon='plus'
        href={`/product/product-control/usage-purpose/${id}/add-intended-use`}
      >
        Add New Intended Use
      </Button>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Usage Details
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Usage Details'
            description='The usage details will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Usage Details
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Usage Purpose Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <UsagePurposeForm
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

export default UsagePurposeDetail
