import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import MarketDataLogCard from '@/components/features/product/product-control/one-time-purchase/marketDataLogCard'
import OnDemandCard from '@/components/features/product/product-control/one-time-purchase/onDemandCard'
import OneTimePurchaseUnderReviewTable from '@/components/features/product/product-control/one-time-purchase/oneTimePurchaseUnderReviewTable'

const Page = () => {
  return (
    <ProductControlLayout>
      <div className='flex flex-col gap-6'>
        <MarketDataLogCard />
        <OnDemandCard />
        <OneTimePurchaseUnderReviewTable />
      </div>
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
