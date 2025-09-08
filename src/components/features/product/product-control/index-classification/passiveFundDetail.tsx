import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import PassiveFundForm from './passiveFundForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  id: 1,
  index_classification_name: 'ETF',
  licensee_domicile: 'Both (Foreign & Local)',
  tiers: [
    {
      name: 'Tier 1',
      min_aum: { idr: '0', usd: '0' },
      max_aum: { idr: '10.000.000.000', usd: '0' },
      bps: ['1.5', '10.000'],
      min_fee: { idr: '1.500.000', usd: '100' },
      max_fee: { idr: '-', usd: '-' },
    },
    {
      name: 'Tier 2',
      min_aum: { idr: '10.000.000.001', usd: '101' },
      max_aum: { idr: '100.000.000.000', usd: '100.000' },
      bps: ['1', '100'],
      min_fee: { idr: '1.500.000', usd: '100' },
      max_fee: { idr: '1.500.000', usd: '100' },
    },
    {
      name: 'Tier 3',
      min_aum: { idr: '100.000.000.001', usd: '100.001' },
      max_aum: { idr: '999.999.999.999', usd: '999.999.999.999' },
      bps: ['0.5', '100'],
      min_fee: { idr: '1.500.000', usd: '100' },
      max_fee: { idr: '1.900.000', usd: '100' },
    },
  ],
  status: true,
}

const PassiveFundDetail = () => {
  const router = useRouter()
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
            Edit Index Classification
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Index Classification'
            description='The index classification will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Index Classification
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Passive Fund Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <PassiveFundForm
        onSave={() => setIsEdit(false)}
        onCancel={() => setIsEdit(false)}
        isLoading={false}
        isSubmitting={false}
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
      />
    </DetailCard>
  )
}

export default PassiveFundDetail
