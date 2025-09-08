import Dashboard from '@/components/ui/layout/dashboard'
import CompanyTypeDetail from '@/components/features/licensee/licensee-control/company-type/companyTypeDetail'

const Page = () => {
  return <CompanyTypeDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
