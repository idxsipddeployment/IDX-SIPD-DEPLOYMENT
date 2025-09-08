import Dashboard from '@/components/ui/layout/dashboard'

import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import IndexClassification from '@/components/features/product/product-control/index-classification/indexClassification'

const Page = () => {
  return (
    <ProductControlLayout>
      <IndexClassification />
    </ProductControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
