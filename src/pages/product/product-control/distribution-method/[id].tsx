import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import DistributionMethodDetail from '@/components/features/product/product-control/distribution-method/distributionMethodDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <DistributionMethodDetail />
      <LogTable title='Distribution Method Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
