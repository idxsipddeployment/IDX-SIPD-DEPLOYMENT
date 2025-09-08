import Dashboard from '@/components/ui/layout/dashboard'
import ConstitutiveDocumentTable from '@/components/features/licensee/licensee-control/constitutive-document/constitutiveDocumentTable'
import LicenseeControlLayout from '@/components/features/licensee/licensee-control/licenseeControlLayout'
import LicenseeControlUnderReview from '@/components/features/licensee/licensee-control/licenseeControlUnderReview'

const Page = () => {
  return (
    <LicenseeControlLayout>
      <ConstitutiveDocumentTable />
      <LicenseeControlUnderReview />
    </LicenseeControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
