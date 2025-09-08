import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import TierDetail from '@/components/features/product/product-control/usage-purpose/tierDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <TierDetail />
      <LogTable title='Tier Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
