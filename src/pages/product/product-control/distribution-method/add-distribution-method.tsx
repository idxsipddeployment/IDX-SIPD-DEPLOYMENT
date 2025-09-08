import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import DistributionMethodForm from '@/components/features/product/product-control/distribution-method/distributionMethodForm'

const Page = () => {
  const router = useRouter()

  const handleSave = (data: any) => {
    console.log('Saving distribution method data:', data)
    // Add your save logic here
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <DetailCard title='Distribution Method Details' icon={<Icons.FolderIcon className='text-brand size-5' />}>
      <DistributionMethodForm onSave={handleSave} onCancel={handleCancel} isLoading={false} isSubmitting={false} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
