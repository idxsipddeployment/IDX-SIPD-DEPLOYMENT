import Dashboard from '@/components/ui/layout/dashboard'
import AddCustomProduct from '@/components/features/product/product-data/custom-product/addCustomProduct'

const Page = () => {
  return <AddCustomProduct />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
