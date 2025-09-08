import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import ManualForm from '@/components/features/guide-help/manual-book/manualForm'

const Page = () => {
  const router = useRouter()

  const handleSave = (data: any) => {
    console.log('Saving manual licensee data:', data)
    // Add your save logic here
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <DetailCard title='Add Licensee Manual Book' icon={<Icons.Bookmark2 className='text-brand size-5' />}>
      <ManualForm
        title='Licensee Manual Book Information'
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
