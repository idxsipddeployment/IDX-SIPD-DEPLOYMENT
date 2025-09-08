import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import IndexClassificationForm from './indexClassificationForm'
import PassiveFundTable from './passiveFundTable'
import IndexClassificationUnderReviewTable from './indexClassificationUnderReviewTable'

const DUMMY_DATA = {
  active_fund: {
    idr: '44000000',
    usd: '7700',
  },
}

const IndexClassification = () => {
  const [isEdit, setIsEdit] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      <Button
        className='btn-brand btn-sm whitespace-nowrap'
        icon='plus'
        href='/product/product-control/index-classification/add-passive-fund'
      >
        Add New Passive Fund
      </Button>
      {!isEdit && (
        <Button className='btn-outline-greyscale btn-sm whitespace-nowrap' icon='edit' onClick={() => setIsEdit(true)}>
          Edit Active Fund
        </Button>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='Index Classification'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <div className='flex flex-col gap-6'>
          <IndexClassificationForm
            onSave={(data) => console.log(data)}
            onCancel={() => setIsEdit(false)}
            isLoading={false}
            isSubmitting={false}
            initialValues={DUMMY_DATA}
            isEdit={isEdit}
          />
          <PassiveFundTable />
        </div>
      </DetailCard>
      <IndexClassificationUnderReviewTable />
    </div>
  )
}

export default IndexClassification
