import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import TierForm from './tierForm'

const DUMMY_DATA = {
  id: 1,
  tier_name: 'Tier 1',
  description: 'Number of Index,  ≤ 10',
  tier_status: true,
}

const TierDetail = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = !isEdit && (
    <div className='flex items-center gap-2'>
      <Button className='btn-outline-greyscale btn-sm whitespace-nowrap' icon='edit' onClick={() => setIsEdit(true)}>
        Edit Tier Details
      </Button>
      <DeleteDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onOpen={() => setIsDeleteModalOpen(true)}
        onSubmit={() => {}}
        disabled={false}
        title='Delete Tier Details'
        description='The tier details will be permanently deleted. This action cannot be recovered. Continue?'
      >
        Delete Tier Details
      </DeleteDialog>
    </div>
  )

  return (
    <DetailCard
      title='Tier Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <TierForm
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

export default TierDetail
