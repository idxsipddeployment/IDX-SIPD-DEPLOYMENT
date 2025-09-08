import Dashboard from '@/components/ui/layout/dashboard'
import UnitOfCountTable from '@/components/features/report/uoc/unitOfCountTable'
import ReportHistoryLog from '@/components/features/report/reportHistoryLog'
import UnitOfCountInsight from '@/components/features/report/uoc/unitOfCountInsight'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <UnitOfCountInsight />
      <UnitOfCountTable />
      <ReportHistoryLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
