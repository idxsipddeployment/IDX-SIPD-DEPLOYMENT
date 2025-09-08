import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import { InternalInquiryDetail, InquiryLogTable } from '@/components/features/licensee-approval/internal-inquiry'

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  const handleApprove = () => {
    console.log('Approved inquiry:', id)
    router.push('/licensee-approval/internal-inquiry')
  }

  const handleDecline = () => {
    console.log('Declined inquiry:', id)
    router.push('/licensee-approval/internal-inquiry')
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Breadcrumb */}
      <div className='mb-4 text-sm text-greyscale-6'>
        <span>Licensee Approval</span> / <span>Internal Inquiry</span> / <span>Edi Rahmadi</span>
      </div>

      {/* Detail */}
      <InternalInquiryDetail onApprove={handleApprove} onDecline={handleDecline} />

      {/* Log Table */}
      <InquiryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
