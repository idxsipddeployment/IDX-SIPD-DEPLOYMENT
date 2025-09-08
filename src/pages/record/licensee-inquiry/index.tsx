import Dashboard from '@/components/ui/layout/dashboard'
import LicenseeInquiryInsight from '@/components/features/record/licensee-inquriy/licenseeInquiryInsight'
import LicenseeInquiryPipelines from '@/components/features/record/licensee-inquriy/licenseeInquiryPipelines'
import LicenseeInquiryTable from '@/components/features/record/licensee-inquriy/licenseeInquiryTable'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LicenseeInquiryInsight />
      <LicenseeInquiryTable />
      <LicenseeInquiryPipelines />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
