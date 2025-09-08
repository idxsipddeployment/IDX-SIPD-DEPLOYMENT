import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import InquirySalesPipelineRecordForm from '@/components/features/record/inquiry-sales-pipline-record/inquirySalesPipelineRecordForm'

const Page = () => {
  const router = useRouter()

  const handleSave = (data: any) => {
    console.log('Saving approval record data:', data)
    // Add your save logic here
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <DetailCard title='Add Inquiry Sales Pipeline Record' icon={<Icons.FolderIcon className='text-brand size-5' />}>
      <InquirySalesPipelineRecordForm
        onSave={handleSave}
        onCancel={handleCancel}
        isLoading={false}
        isSubmitting={false}
      />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
