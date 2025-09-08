import Dashboard from '@/components/ui/layout/dashboard'
import LicenseeDocumentDetail from '@/components/features/licensee/licensee-document/licenseeDocumentDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LicenseeDocumentDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
