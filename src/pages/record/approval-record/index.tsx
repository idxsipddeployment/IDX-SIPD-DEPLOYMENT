import ApprovalRecordInsightsSection from '@/components/features/record/approval-record/approvalRecordInsightsSection'
import ApprovalRecordTable from '@/components/features/record/approval-record/approvalRecordTable'
import Dashboard from '@/components/ui/layout/dashboard'

const ApprovalRecordIndexPage = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ApprovalRecordInsightsSection />
      <ApprovalRecordTable />
    </div>
  )
}

ApprovalRecordIndexPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default ApprovalRecordIndexPage
