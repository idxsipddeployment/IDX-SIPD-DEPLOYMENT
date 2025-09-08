import Dashboard from '@/components/ui/layout/dashboard'
import OneTimePurchaseDetail from '@/components/features/product/product-one-time-purchase/oneTimePurchaseDetail'

const Page = () => {
  return <OneTimePurchaseDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
