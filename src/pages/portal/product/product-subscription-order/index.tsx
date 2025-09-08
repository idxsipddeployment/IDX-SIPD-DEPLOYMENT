import Dashboard from '@/components/ui/layout/portalDashboard'
import SubscribedProductTable from '@/components/features/portal/product/product-subscription-order/subscribedProductTable'

const Page = () => {
  return <SubscribedProductTable />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
