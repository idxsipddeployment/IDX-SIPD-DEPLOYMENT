import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import IncomeClassificationForm from '@/components/features/product/product-control/income-classification/incomeClassificationForm'

const Page = () => {
  const router = useRouter()

  const handleSave = (data: any) => {
    console.log('Saving income classification data:', data)
    // Add your save logic here
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <DetailCard title='Market Category Details' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <IncomeClassificationForm onSave={handleSave} onCancel={handleCancel} isLoading={false} isSubmitting={false} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
