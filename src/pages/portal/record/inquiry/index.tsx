import Dashboard from '@/components/ui/layout/portalDashboard'
import { InquiryDataTable, InquiryHistoryLogTable } from '@/components/features/portal/record/inquiry'

const Page = () => {
  return (
    <>
      {/* Inquiry Data Table */}
      <div className='mb-8'>
        <InquiryDataTable />
      </div>

      {/* History Log Table */}
      <div>
        <InquiryHistoryLogTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
