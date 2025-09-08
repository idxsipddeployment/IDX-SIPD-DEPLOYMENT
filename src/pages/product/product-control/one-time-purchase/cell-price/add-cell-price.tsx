import Dashboard from '@/components/ui/layout/dashboard'
import ProductControlLayout from '@/components/features/product/product-control/productControlLayout'
import OnDemandCellsForm from '@/components/features/product/product-control/one-time-purchase/onDemandCellsForm'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useRouter } from 'next/router'

const Page = () => {
  const router = useRouter()
  return (
    <DetailCard title='Cells Price Details' icon={<Icons.FileClip className='text-brand size-5' />}>
      <OnDemandCellsForm onSave={() => router.back()} onCancel={() => router.back()} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
