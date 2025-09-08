import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'

import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import UsagePurposeForm from '@/components/features/product/product-control/usage-purpose/usagePurposeForm'

const Page = () => {
  const router = useRouter()

  return (
    <DetailCard title='Usage Purpose Details' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <UsagePurposeForm onSave={() => {}} onCancel={() => router.back()} isLoading={false} isSubmitting={false} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
