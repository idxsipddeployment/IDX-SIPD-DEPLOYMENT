import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'

import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import OneTimePurchaseProductSummary from './form/oneTimePurchaseProductSummary'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import AddOneTimePurchaseProduct from './form/addOneTimePurchaseProduct'
import ProductReviewLogTable from '../productReviewLogTable'
import ProductHistoryLogTable from '../productHistoryLogTable'

const OneTimePurchaseDetail = () => {
  const router = useRouter()
  const { id, type } = router.query
  const isEdit = type === 'edit'
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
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

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            href={`/product/product-one-time-purchase/${id}?type=edit`}
          >
            Edit Product
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Product'
            description='The product will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Product
          </DeleteDialog>
        </>
      )}
    </div>
  )

  if (isEdit) {
    return <AddOneTimePurchaseProduct isEdit={isEdit} initialValues={form.getValues()} />
  }

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='One Time Purchase Product Details'
        icon={<Icons.AssignmentAdd className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <Form onSave={() => {}} form={form} type='grid' isLoading={false} isSubmitting={false}>
          <OneTimePurchaseProductSummary />
        </Form>
      </DetailCard>

      <ProductReviewLogTable />
      <ProductHistoryLogTable />
    </div>
  )
}

export default OneTimePurchaseDetail
