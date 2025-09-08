import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import OnDemandCellsForm from './onDemandCellsForm'

const DUMMY_DATA = {
  tier: 1,
  cells_number: { from: '0', to: '10.000' },
  price_per_cells: { idr: '6', usd: '0.00006' },
  processing_fee_auto: { idr: '75.000', usd: '7.5' },
  processing_fee_manual: { idr: '187.500', usd: '15' },
  tier_multiplier: '1.5',
}

const OnDemandCellsDetail = () => {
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
            Edit Cells Price
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Cells Price'
            description='This action cannot be recovered. Continue?'
          >
            Delete Cells Price
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Cells Price Details'
      icon={<Icons.FileClip className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <OnDemandCellsForm
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
        onSave={() => setIsEdit(false)}
        onCancel={() => setIsEdit(false)}
      />
    </DetailCard>
  )
}

export default OnDemandCellsDetail
