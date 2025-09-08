import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import { useRouter } from 'next/router'
import SubscriptionForm from './subscriptionForm'
import AffiliateCompanyTable from './affiliateCompanyTable'
import SubscriptionBillingLogTable from './subscriptionBillingLog'
import SubscriptionLog from './subscriptionLog'
import TerminateProductDialog from '@/components/ui/dialog/terminateProductDialog'

const DUMMY_DATA = {
  id: 1,
  // Subscription Information
  subscription_name: 'BCA Enterprise License',
  subscription_type: 'enterprise',
  subscription_period: 'yearly',
  subscription_start_date: new Date('2024-01-01'),
  subscription_end_date: new Date('2024-12-31'),
  subscription_status: 'active',
  subscription_amount: '50000',
  subscription_currency: 'USD',
  subscription_description:
    'Enterprise license for Bank Central Asia with full access to all features and premium support.',

  // Product Information
  product_name: 'IDX Trading Platform Pro',
  product_type: 'platform',
  product_category: 'financial',
  product_version: '2.1.0',
  product_license_type: 'subscription',
  product_features:
    'Real-time market data, Advanced charting tools, Risk management features, API access, Custom reporting',
  product_limitations: 'Maximum 100 concurrent users, Data retention limited to 2 years',
  product_support_level: 'premium',
  product_documentation: 'https://docs.idx-trading-platform.com',
}

const SubscriptionDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isTerminateDialogOpen, setIsTerminateDialogOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Subscription
          </Button>

          <Button
            className='btn-brand btn-sm whitespace-nowrap'
            icon={<Icons.FileX2 className='text-white size-5' />}
            onClick={() => setIsTerminateDialogOpen(true)}
          >
            Terminate Product
          </Button>
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Subscription Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <SubscriptionForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && (
        <>
          <AffiliateCompanyTable />
          <SubscriptionBillingLogTable />
          <SubscriptionLog />
        </>
      )}

      <TerminateProductDialog
        isOpen={isTerminateDialogOpen}
        onClose={() => setIsTerminateDialogOpen(false)}
        onTerminate={(data) => {
          console.log('Terminating product:', data)
          setIsTerminateDialogOpen(false)
          alert('Product terminated!')
        }}
        productName={DUMMY_DATA.product_name}
      />
    </>
  )
}

export default SubscriptionDetail
