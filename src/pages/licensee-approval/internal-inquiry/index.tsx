import Dashboard from '@/components/ui/layout/dashboard'
import { InternalInquiryTable, InquiryLogTable } from '@/components/features/licensee-approval/internal-inquiry'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <InternalInquiryTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
