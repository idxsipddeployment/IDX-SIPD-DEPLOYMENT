import Dashboard from '@/components/ui/layout/dashboard'
import AddOneTimePurchaseProduct from '@/components/features/product/product-one-time-purchase/form/addOneTimePurchaseProduct'

const Page = () => {
  return <AddOneTimePurchaseProduct />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
