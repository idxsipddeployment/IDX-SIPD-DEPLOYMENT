import Dashboard from '@/components/ui/layout/dashboard'

import ApprovalRecordDetail from '@/components/features/record/approval-record/approvalRecordDetail'
import InquryLog from '@/components/features/record/inquryLog'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ApprovalRecordDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
