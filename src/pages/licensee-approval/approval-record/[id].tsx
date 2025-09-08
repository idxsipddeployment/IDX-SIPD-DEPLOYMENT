import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import { ApprovalRecordDetail, ApprovalRecordLogTable } from '@/components/features/licensee-approval/approval-record'

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  const handleApprove = () => {
    console.log('Approved approval record:', id)
    router.push('/licensee-approval/approval-record')
  }

  const handleDecline = () => {
    console.log('Declined approval record:', id)
    router.push('/licensee-approval/approval-record')
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Breadcrumb */}
      <div className='mb-4 text-sm text-greyscale-6'>
        <span>Licensee Approval</span> / <span>Approval Record</span> / <span>Edi Rahmadi</span>
      </div>

      {/* Detail */}
      <ApprovalRecordDetail onApprove={handleApprove} onDecline={handleDecline} />

      {/* Log Table */}
      <ApprovalRecordLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
