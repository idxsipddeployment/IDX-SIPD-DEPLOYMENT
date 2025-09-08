import { SubscriptionInfo } from '@/components/features/portal/profile/subscription/subscriptionInfo'
import { SubscriptionTables } from '@/components/features/portal/profile/subscription/subscriptionTables'
import Dashboard from '@/components/ui/layout/portalDashboard'

const SubscriptionDetailPage = () => {
  return (
    <div className='space-y-6'>
      <SubscriptionInfo />
      <SubscriptionTables />
    </div>
  )
}

SubscriptionDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default SubscriptionDetailPage
