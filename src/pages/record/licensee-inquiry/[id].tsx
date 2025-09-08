import Dashboard from '@/components/ui/layout/dashboard'

import LicenseeInquiryDetail from '@/components/features/record/licensee-inquriy/licenseeInquiryDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LicenseeInquiryDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
