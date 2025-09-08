import Dashboard from '@/components/ui/layout/dashboard'
import InternalInquiryInsight from '@/components/features/record/internal-inquiry/internalInquiryInsight'
import InternalInquiryTable from '@/components/features/record/internal-inquiry/internalInquiryTable'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <InternalInquiryInsight />
      <InternalInquiryTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
