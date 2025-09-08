import AddProductData from '@/components/features/product/product-data/addProductData'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return <AddProductData />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
