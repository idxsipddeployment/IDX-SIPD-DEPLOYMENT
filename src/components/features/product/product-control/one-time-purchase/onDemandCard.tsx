import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import OnDemandPriceCellsTable from './onDemandPriceCellsTable'
import OnDemandForm from './onDemandForm'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const OnDemandCard = () => {
  const [isEdit, setIsEdit] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      <Button
        className='btn-brand btn-sm whitespace-nowrap'
        icon='plus'
        href='/product/product-control/one-time-purchase/cell-price/add-cell-price'
      >
        Add New Cells Tier
      </Button>
      {!isEdit && (
        <Button
          className='btn-outline-greyscale btn-sm whitespace-nowrap'
          icon='edit'
          onClick={() => setIsEdit(!isEdit)}
        >
          Edit Price
        </Button>
      )}
    </div>
  )

  return (
    <DetailCard title='On Demand' icon={<Icons.File className='text-brand size-5' />} actionButtons={actionButtons}>
      <div className='flex flex-col gap-6'>
        <OnDemandForm
          isEdit={isEdit}
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          initialValues={{
            max_price: { idr: '1.500.000', usd: '100' },
          }}
        />
        <FormAccordion title='On Demand Price Cells'>
          <OnDemandPriceCellsTable />
        </FormAccordion>
      </div>
    </DetailCard>
  )
}
export default OnDemandCard
