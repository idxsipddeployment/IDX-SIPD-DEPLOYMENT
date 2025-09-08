import Dashboard from '@/components/ui/layout/dashboard'

import InquirySalesPipelineRecordDetail from '@/components/features/record/inquiry-sales-pipline-record/inquirySalesPipelineRecordDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <InquirySalesPipelineRecordDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
