import Dashboard from '@/components/ui/layout/dashboard'

import LicenseeHistoryLog from '@/components/features/licensee/licensee-document/licenseeHistoryLog'
import LicenseeUnderReview from '@/components/features/licensee/licenseeUnderReview'
import LicenseeDocumentTable from '@/components/features/licensee/licensee-document/licenseeDocumentTable'
import LicenseeFolders from '@/components/features/licensee/licensee-document/licenseeFolders'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LicenseeFolders />
      <LicenseeDocumentTable />
      <LicenseeUnderReview />
      <LicenseeHistoryLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
