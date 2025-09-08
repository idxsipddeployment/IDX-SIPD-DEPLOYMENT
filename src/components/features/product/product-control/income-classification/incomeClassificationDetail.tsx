import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import IncomeClassificationForm from './incomeClassificationForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  id: 1,
  income_classification_name: 'Informational Fee',
  income_classification_status: true,
}

const IncomeClassificationDetail = () => {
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
            Edit Income Classification
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Income Classification'
            description='The income classification will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Income Classification
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Market Category Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <IncomeClassificationForm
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

export default IncomeClassificationDetail
