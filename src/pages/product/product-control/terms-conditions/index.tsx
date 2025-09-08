import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import TermsConditionsTable from '@/components/features/product/product-control/terms-conditions/termsConditionsTable'
import TermsConditionsUnderReviewTable from '@/components/features/product/product-control/terms-conditions/termsConditionsUnderReviewTable'

const Page = () => {
  return (
    <ProductControlLayout>
      <TermsConditionsTable />
      <TermsConditionsUnderReviewTable />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
