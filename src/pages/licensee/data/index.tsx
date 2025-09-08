import Dashboard from '@/components/ui/layout/dashboard'
import LicenseeDataTable from '@/components/features/licensee/licensee-data/licenseeDataTable'
import LicenseeDataHistoryLog from '@/components/features/licensee/licensee-data/licenseeDataHistoryLog'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LicenseeDataTable />
      <LicenseeDataHistoryLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
