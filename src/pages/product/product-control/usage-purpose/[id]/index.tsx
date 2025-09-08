import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import UsagePurposeDetail from '@/components/features/product/product-control/usage-purpose/usagePurposeDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <UsagePurposeDetail />
      <LogTable title='Usage Purpose Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
