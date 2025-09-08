import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import DistributionMethodTable from '@/components/features/product/product-control/distribution-method/distributionMethodTable'
import DistributionMethodUnderReviewTable from '@/components/features/product/product-control/distribution-method/distributionMethodUnderReviewTable'

const Page = () => {
  return (
    <ProductControlLayout>
      <DistributionMethodTable />
      <DistributionMethodUnderReviewTable />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
