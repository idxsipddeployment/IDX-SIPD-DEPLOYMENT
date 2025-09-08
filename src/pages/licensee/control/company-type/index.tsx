import Dashboard from '@/components/ui/layout/dashboard'
import CompanyTypeTable from '@/components/features/licensee/licensee-control/company-type/companyTypeTable'
import LicenseeControlLayout from '@/components/features/licensee/licensee-control/licenseeControlLayout'
import LicenseeControlUnderReview from '@/components/features/licensee/licensee-control/licenseeControlUnderReview'

const Page = () => {
  return (
    <LicenseeControlLayout>
      <CompanyTypeTable />
      <LicenseeControlUnderReview />
    </LicenseeControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
