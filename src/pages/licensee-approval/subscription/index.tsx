import Dashboard from '@/components/ui/layout/dashboard'
import { SubscriptionTable, SubscriptionHistoryLogTable } from '@/components/features/licensee-approval/subscription'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <SubscriptionTable />
      <SubscriptionHistoryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
