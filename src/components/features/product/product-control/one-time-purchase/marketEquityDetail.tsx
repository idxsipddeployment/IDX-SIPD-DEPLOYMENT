import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import MarketEquityForm from './markingEquityForm'

const DUMMY_DATA = {
  market_category: 'Equity',
  price: { idr: '3.000.000', usd: '150' },
}

const MarketEquityDetail = () => {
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
            title='Delete Market Data Log'
            description='This action cannot be recovered. Continue?'
          >
            Delete Market Data Log
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Market Data Log Details'
      icon={<Icons.FileClip className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <MarketEquityForm
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
        onSave={() => setIsEdit(false)}
        onCancel={() => setIsEdit(false)}
      />
    </DetailCard>
  )
}

export default MarketEquityDetail
