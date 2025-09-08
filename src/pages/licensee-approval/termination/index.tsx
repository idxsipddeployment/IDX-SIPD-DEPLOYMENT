import Dashboard from '@/components/ui/layout/dashboard'
import {
  TerminationTable,
  ProductSubscriptionTable,
  TerminationHistoryLogTable,
} from '@/components/features/licensee-approval/termination'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <TerminationTable />
      <ProductSubscriptionTable />
      <TerminationHistoryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
