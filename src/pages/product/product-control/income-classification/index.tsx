import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import IncomeClassificationTable from '@/components/features/product/product-control/income-classification/incomeClassificationTable'
import IncomeClassificationUnderReviewTable from '@/components/features/product/product-control/income-classification/incomeClassificationUnderReviewTable'

const Page = () => {
  return (
    <ProductControlLayout>
      <IncomeClassificationTable />
      <IncomeClassificationUnderReviewTable />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
