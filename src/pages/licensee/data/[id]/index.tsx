import Dashboard from '@/components/ui/layout/dashboard'
import LicenseeDataDetail from '@/components/features/licensee/licensee-data/licenseeDataDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LicenseeDataDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
