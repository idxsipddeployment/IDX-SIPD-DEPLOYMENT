import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import DistributionMethodForm from './distributionMethodForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  id: 1,
  distribution_method_name: 'Indirect',
  distribution_method_status: true,
  discount_status: true,
  discount_type: 'Percentage',
  discount_amount: '25%',
}

const DistributionMethodDetail = () => {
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
            Edit Distribution Method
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
            Delete Distribution Method
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Distribution Method Details'
      icon={<Icons.FolderIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <DistributionMethodForm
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

export default DistributionMethodDetail
