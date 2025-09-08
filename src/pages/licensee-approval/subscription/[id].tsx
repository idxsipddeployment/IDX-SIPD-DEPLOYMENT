import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import { SubscriptionDetail, SubscriptionLogTable } from '@/components/features/licensee-approval/subscription'

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  const handleReject = () => {
    console.log('Rejected subscription:', id)
    router.push('/licensee-approval/subscription')
  }

  const handleProcessSubscription = () => {
    console.log('Processed subscription:', id)
    router.push('/licensee-approval/subscription')
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Breadcrumb */}
      <div className='mb-4 text-sm text-greyscale-6'>
        <span>Licensee Approval</span> / <span>Subscription</span>
      </div>

      {/* Detail */}
      <SubscriptionDetail onReject={handleReject} onProcessSubscription={handleProcessSubscription} />

      {/* Log Table */}
      <SubscriptionLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
