import Dashboard from '@/components/ui/layout/dashboard'

import InternalInquiryDetail from '@/components/features/record/internal-inquiry/internalInquiryDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <InternalInquiryDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
