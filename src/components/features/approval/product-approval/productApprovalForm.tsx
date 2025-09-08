import { useState } from 'react'
import ProductPurposeForm from '../../product/product-data/form/productPurposeForm'
import ProductInformationForm from '../../product/product-data/form/productInformationForm'
import { useForm } from 'react-hook-form'
import { Icons } from '@/components/ui/icons'
import DetailCard from '@/components/ui/common/detailCard'
import Form from '@/components/ui/form'
import ProductFeeDisplayForm from '../../product/product-data/form/productFeeDisplayForm'
import DiscountTable from '../../product/product-data/discountTable'
import { Button } from '@/components/ui/button/button'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

const ProductApprovalForm = () => {
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const handleApprove = () => {
    // handle approve logic here
  }

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
  }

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

  return (
    <DetailCard title='Product Details' icon={<Icons.ContractIcon className='text-brand' />}>
      <Form onSave={() => {}} form={form} type='grid' isLoading={false} isSubmitting={false} disabled>
        <div className='flex flex-col gap-6'>
          <ProductPurposeForm form={form} />
          <ProductInformationForm form={form} />
          <ProductFeeDisplayForm form={form} />
          <DiscountTable disabled />

          <div className='flex items-center justify-center gap-3 mt-8'>
            <Button
              type='button'
              className='w-full max-w-64 btn-outline-red btn-sm'
              onClick={() => setOpenDecline(true)}
            >
              Decline
            </Button>
            <Button type='button' className='w-full max-w-64 btn-green btn-sm' onClick={() => setOpenApprove(true)}>
              Approve
            </Button>
          </div>

          <ApproveAlertDialog
            open={openApprove}
            onOpenChange={setOpenApprove}
            onApprove={handleApprove}
            confirmTitle='Approve Product'
            confirmDesc='Are you sure you want to approve this product?'
            successTitle='Success - Approved'
            successDesc='Product has been approved successfully'
          />

          <DeclineDialog
            isOpen={openDecline}
            onClose={() => setOpenDecline(false)}
            onDecline={handleDecline}
            title='Decline Product'
            description='Are you sure you want to decline this product? This action cannot be undone.'
          />
        </div>
      </Form>
    </DetailCard>
  )
}

export default ProductApprovalForm
