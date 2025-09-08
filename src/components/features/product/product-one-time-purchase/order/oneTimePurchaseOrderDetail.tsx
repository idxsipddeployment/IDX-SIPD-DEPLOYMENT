'use client'

import OneTimePurchaseOrderLicenseeForm from './oneTimePurchaseOrderLicenseeForm'
import OneTimePurchaseOrderInfoForm from './oneTimePurchaseOrderInfoForm'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import OneTimePurchaseProductFeeForm from '../form/oneTimePurchaseProductFeeForm'
import OneTimePurchaseProductInformationForm from '../form/oneTimePurchaseProductInformationForm'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'

const OneTimePurchaseOrderDetail = () => {
  const form = useForm({
    defaultValues: {
      product_name: 'On Demand Trading Status',
      product_classification: 'IDX Market Data',
      data_type: 'Real-time',
      terms_conditions: 'Standard IDX terms and conditions apply',
      product_description: 'Real-time trading status data for market analysis',
      product_status: true,
      product_launch_date: '2025-01-15',
      licensee: ['PT Bank BCA Tbk', 'PT Mandiri Sekuritas'],
      cell_number: 'C001',
      recommended_price_idr: '2500000',
      recommended_price_usd: '150',
      maximum_product_price_idr: '5000000',
      maximum_product_price_usd: '300',
      product_price_idr: '1956383',
      product_price_usd: '200',
      discount_type: 'Percentage',
      discount_amount_idr: '25',
      discount_amount_usd: '25',
      final_product_price_idr: '1467287',
      final_product_price_usd: '150',
    },
  })

  return (
    <DetailCard title='One Time Purchase Historical Order' icon={<Icons.AssignmentAdd className='text-brand size-5' />}>
      <div className='flex flex-col gap-6'>
        <OneTimePurchaseOrderLicenseeForm />
        <OneTimePurchaseOrderInfoForm />
        <Form
          onSave={() => {}}
          form={form}
          type='grid'
          isLoading={false}
          isSubmitting={false}
          className='gap-6'
          disabled
        >
          <OneTimePurchaseProductFeeForm />
          <OneTimePurchaseProductInformationForm />
        </Form>
      </div>
    </DetailCard>
  )
}

export default OneTimePurchaseOrderDetail
