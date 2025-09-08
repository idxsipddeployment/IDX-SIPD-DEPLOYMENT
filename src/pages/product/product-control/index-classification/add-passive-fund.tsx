import Dashboard from '@/components/ui/layout/dashboard'
import { useRouter } from 'next/router'
import PassiveFundForm from '@/components/features/product/product-control/index-classification/passiveFundForm'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'

const Page = () => {
  const router = useRouter()

  const handleSave = (data: any) => {
    console.log(data)
    router.back()
  }

  return (
    <DetailCard title='Passive Fund Details' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <PassiveFundForm onSave={handleSave} onCancel={() => router.back()} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
