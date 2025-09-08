import Dashboard from '@/components/ui/layout/dashboard'

import UsagePurposeTable from '@/components/features/product/product-control/usage-purpose/usagePurposeTable'
import UsagePurposeUnderReviewTable from '@/components/features/product/product-control/usage-purpose/usagePurposeUnderReviewTable'
import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'

const Page = () => {
  return (
    <ProductControlLayout>
      <UsagePurposeTable />
      <UsagePurposeUnderReviewTable />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
