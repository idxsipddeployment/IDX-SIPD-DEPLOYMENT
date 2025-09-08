import Dashboard from '@/components/ui/layout/dashboard'
import { ApprovalRecordTable, ApprovalRecordLogTable } from '@/components/features/licensee-approval/approval-record'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ApprovalRecordTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
