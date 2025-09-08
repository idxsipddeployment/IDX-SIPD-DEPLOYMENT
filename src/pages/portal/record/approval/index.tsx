import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { ApprovalRecordTable, HistoryLogTable } from '@/components/features/portal/record/approval'
import { useRouter } from 'next/router'

const Page = () => {
  const router = useRouter()

  return (
    <>
      {/* Approval Record Table */}
      <div className='mb-8'>
        <ApprovalRecordTable />
      </div>

      {/* History Log Table */}
      <div>
        <HistoryLogTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
