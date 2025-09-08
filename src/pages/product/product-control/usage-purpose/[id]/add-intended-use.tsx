import Dashboard from '@/components/ui/layout/dashboard'

import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import IntendedUseForm from '@/components/features/product/product-control/usage-purpose/intendedeUseForm'
import { useRouter } from 'next/router'

const Page = () => {
  const router = useRouter()

  return (
    <DetailCard title='Add New Intended Use' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <IntendedUseForm onSave={() => {}} onCancel={() => router.back()} isLoading={false} isSubmitting={false} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
