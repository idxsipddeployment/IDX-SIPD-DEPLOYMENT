import OneTimePurchaseOrderDetail from '@/components/features/product/product-one-time-purchase/order/oneTimePurchaseOrderDetail'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return <OneTimePurchaseOrderDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
