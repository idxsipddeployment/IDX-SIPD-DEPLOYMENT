import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import TimeOfDistributionTable from '@/components/features/product/product-control/time-of-distribution/timeOfDistributionTable'
import TimeOfDistributionUnderReviewTable from '@/components/features/product/product-control/time-of-distribution/timeOfDistributionUnderReviewTable'

const Page = () => {
  return (
    <ProductControlLayout>
      <TimeOfDistributionTable />
      <TimeOfDistributionUnderReviewTable />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
