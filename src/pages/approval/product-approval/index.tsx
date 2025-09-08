import HistoryLog from '@/components/features/approval/product-approval/historyLog'
import ProductApprovalTable from '@/components/features/approval/product-approval/productApprovalTable'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ProductApprovalTable />
      <HistoryLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
