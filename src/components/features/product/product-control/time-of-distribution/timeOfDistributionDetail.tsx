import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import TimeOfDistributionForm from './timeOfDistributionForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  id: 1,
  time_of_distribution_name: 'Real Time',
  time_of_distribution_status: true,
}

const TimeOfDistributionDetail = () => {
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
            Edit Time of Distribution
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Time of Distribution'
            description='The time of distribution will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Time of Distribution
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Time of Distribution Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <TimeOfDistributionForm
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

export default TimeOfDistributionDetail
