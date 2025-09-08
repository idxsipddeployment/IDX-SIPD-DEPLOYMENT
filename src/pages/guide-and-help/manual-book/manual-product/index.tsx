import Dashboard from '@/components/ui/layout/dashboard'
import ManualProductTable from '@/components/features/guide-help/manual-book/manual-product/manualProductTable'
import ManualBookLayout from '@/components/features/guide-help/manual-book/manualBookLayout'

const Page = () => {
  return (
    <ManualBookLayout>
      <ManualProductTable />
    </ManualBookLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
