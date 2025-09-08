import Dashboard from '@/components/ui/layout/dashboard'
import ConstitutiveCLASDetail from '@/components/features/licensee/licensee-control/constitutive-document/detail/constitutiveCLASDetail'

const Page = () => {
  return <ConstitutiveCLASDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
