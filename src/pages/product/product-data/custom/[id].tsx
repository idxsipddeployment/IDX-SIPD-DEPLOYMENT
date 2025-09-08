import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import Dashboard from '@/components/ui/layout/dashboard'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import AddProductData from '@/components/features/product/product-data/addProductData'
import ProductUnderReviewTable from '@/components/features/product/productUnderReviewTable'
import ProductHistoryLogTable from '@/components/features/product/productHistoryLogTable'
import DiscountTable from '@/components/features/product/product-data/discountTable'
import CustomProductSummary from '@/components/features/product/product-data/custom-product/form/customProductSummary'
import ProductReviewLogTable from '@/components/features/product/productReviewLogTable'

const Page = () => {
  const router = useRouter()
  const { id, type } = router.query
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const form = useForm({
    defaultValues: {
      id: 1,
      product_name: 'IDX Non Display Usage - Category 3 Index Creation',
      product_parent: 'IDX Non Display Usage',
      usage_purpose: 'Non Display',
      intended_use: ['Category 3 - Index Creation'],
      product_launch_date: '2025-01-12',
      licensee: ['PT Bank BCA Tbk', 'PT Mandiri Sekuritas'],
      main_connection_fee: {
        idr: '50000000',
        usd: '3500',
      },
      additional_connection_fee: {
        idr: '25000000',
        usd: '1750',
      },
      status: 'Active',
      created_by: 'Dimas Adhikoro',
      created_date: '2024-08-15',
      last_modified: '2024-08-20',
    },
  })

  const isEdit = type === 'edit'

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            href={`/product/product-data/custom/${id}?type=edit`}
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
    return <AddProductData isEdit={isEdit} initialValues={form.getValues()} />
  }

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='Product Details'
        icon={<Icons.AssignmentAdd className='text-brand' />}
        actionButtons={actionButtons}
      >
        <Form
          onSave={() => {}}
          form={form}
          type='grid'
          disabled
          isLoading={false}
          isSubmitting={false}
          className='flex flex-col gap-6'
        >
          <CustomProductSummary form={form} />
          <DiscountTable />
        </Form>
      </DetailCard>
      <ProductReviewLogTable />
      <ProductHistoryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
