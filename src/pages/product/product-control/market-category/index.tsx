import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import MarketCategoryTable from '@/components/features/product/product-control/market-category/marketCategoryTable'
import MarketCategoryUnderReviewTable from '@/components/features/product/product-control/market-category/marketCategoryUnderReviewTable'

const Page = () => {
  return (
    <ProductControlLayout>
      <MarketCategoryTable />
      <MarketCategoryUnderReviewTable />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
