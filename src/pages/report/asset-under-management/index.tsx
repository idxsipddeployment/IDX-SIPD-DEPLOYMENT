import Dashboard from '@/components/ui/layout/dashboard'
import AumInsight from '@/components/features/report/aum/aumInsight'
import ReportHistoryLog from '@/components/features/report/reportHistoryLog'
import AumTable from '@/components/features/report/aum/aumTable'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <AumInsight />
      <AumTable />
      <ReportHistoryLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
