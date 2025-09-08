import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { AUMDataTable, AUMLogTable } from '@/components/features/portal/report/aum'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

const Page = () => {
  const router = useRouter()

  return (
    <>
      {/* Assets Under Management Data Table */}
      <div className='mb-8'>
        <AUMDataTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
