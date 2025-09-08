import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import TimeOfDistributionDetail from '@/components/features/product/product-control/time-of-distribution/timeOfDistributionDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <TimeOfDistributionDetail />
      <LogTable title='Time of Distribution Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
