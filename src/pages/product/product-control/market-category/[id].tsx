import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import MarketCategoryDetail from '@/components/features/product/product-control/market-category/marketCategoryDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <MarketCategoryDetail />
      <LogTable title='Market Category Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
