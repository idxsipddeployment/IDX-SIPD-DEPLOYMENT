import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import Dashboard from '@/components/ui/layout/dashboard'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import ProductDataSummary from '@/components/features/product/product-data/form/productDataSummary'
import AddProductData from '@/components/features/product/product-data/addProductData'
import ProductHistoryLogTable from '@/components/features/product/productHistoryLogTable'
import DiscountTable from '@/components/features/product/product-data/discountTable'
import ProductReviewLogTable from '@/components/features/product/productReviewLogTable'

const ProductDataDetail = () => {
  const router = useRouter()
  const { id, type } = router.query
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const generateValues = () => {
    const obj: any = {}

    for (let i = 0; i < 4; i++) {
      obj[`member_group_tier${i + 1}`] = {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      }
      obj[`member_nongroup_tier${i + 1}`] = {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      }
      obj[`vendor_group_tier${i + 1}`] = {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      }
      obj[`vendor_nongroup_tier${i + 1}`] = {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      }
    }

    return obj
  }

  const form = useForm({
    defaultValues: {
      product_name: 'IDX Market Data Premium',
      usage_purpose: 'Display',
      intended_use: ['Mobile', 'Website', 'Terminal'],
      product_launch_date: '2024-01-15',
      distribution_method: 'Direct Connection',
      time_of_distribution: 'Real Time',
      market_category: 'Equity/Derivative',
      company_type: ['Broker', 'Data Vendor'],
      income_classification: 'Information Fee',
      licensee_domicile: 'Both (Local & Foreign)',
      account_type: 'Company',
      usage_rights: 'Group & Non Group',
      data_idx: true,
      data_provided: ['Trading Status', 'Derivative Contact Data'],
      sample_file: null,
      terms_conditions: 'Terms & Condition IDX Data Market',
      product_description:
        'Trading Status, Tick Price and Volume Data, Stock Data, Derivative Contact Data, Broker Data, Index Data, Suspend/ Unsuspend Stock, Suspend/Unsuspend Derivatives, Equity Order, Derivative Order, Equity Trade, Derivative Trade, GLIMPSE Snapshot',
      member_group: {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      },
      member_nongroup: {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      },
      vendor_group: {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      },
      vendor_nongroup: {
        custom_fee: true,
        main_connection_fee: {
          idr: '44000000',
          usd: '7700',
        },
        additional_connection_fee: {
          idr: '1000000',
          usd: '175',
        },
      },
      ...generateValues(),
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
            href={`/product/product-data/${id}?type=edit`}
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
          <ProductDataSummary form={form} />
          <DiscountTable />
        </Form>
      </DetailCard>
      <ProductReviewLogTable />
      <ProductHistoryLogTable />
    </div>
  )
}

ProductDataDetail.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default ProductDataDetail
