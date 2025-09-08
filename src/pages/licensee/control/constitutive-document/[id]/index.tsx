import Dashboard from '@/components/ui/layout/dashboard'
import ConstitutiveDocumentDetail from '@/components/features/licensee/licensee-control/constitutive-document/constitutiveDocumentDetail'

const Page = () => {
  return <ConstitutiveDocumentDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
