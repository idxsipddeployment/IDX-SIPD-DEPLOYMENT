import Dashboard from '@/components/ui/layout/dashboard'
import SubscriptionDetail from '@/components/features/licensee/licensee-data/subscription/subscriptionDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <SubscriptionDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
