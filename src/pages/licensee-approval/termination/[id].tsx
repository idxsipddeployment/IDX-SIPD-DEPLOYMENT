import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import { TerminationDetail, TerminationLogTable } from '@/components/features/licensee-approval/termination'

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  const handleDecline = () => {
    console.log('Declined termination:', id)
    router.push('/licensee-approval/termination')
  }

  const handleTerminate = () => {
    console.log('Terminated:', id)
    router.push('/licensee-approval/termination')
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='mb-4 text-sm text-greyscale-6'>
        <span>Licensee Approval</span> / <span>Termination</span> / <span>PT Bank Central Asia TBK</span>
      </div>
      <TerminationDetail onDecline={handleDecline} onTerminate={handleTerminate} />
      <TerminationLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
