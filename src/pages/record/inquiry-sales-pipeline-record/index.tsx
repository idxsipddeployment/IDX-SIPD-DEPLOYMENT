import InquirySalesPipelineRecordInsightsSection from '@/components/features/record/inquiry-sales-pipline-record/inquirySalesPipelineRecordInsightsSection'
import InquirySalesPipelineRecordTable from '@/components/features/record/inquiry-sales-pipline-record/inquirySalesPipelineRecordTable'
import InquirySalesPipelines from '@/components/features/record/inquiry-sales-pipline-record/inquirySalesPipelines'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <InquirySalesPipelineRecordInsightsSection />
      <InquirySalesPipelineRecordTable />
      <InquirySalesPipelines />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
