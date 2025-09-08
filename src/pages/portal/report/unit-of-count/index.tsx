import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { UnitOfCountDataTable, UnitOfCountLogTable } from '@/components/features/portal/report/unit-of-count'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

const Page = () => {
  const router = useRouter()

  return (
    <>
      {/* Unit of Count Data Table */}
      <div className='mb-8'>
        <UnitOfCountDataTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
