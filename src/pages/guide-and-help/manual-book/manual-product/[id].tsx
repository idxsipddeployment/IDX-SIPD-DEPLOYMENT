import Dashboard from '@/components/ui/layout/dashboard'
import ManualProductDetail from '@/components/features/guide-help/manual-book/manual-product/manualProductDetail'

const Page = () => {
  return <ManualProductDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
