import Dashboard from '@/components/ui/layout/dashboard'
import TermsConditionsForm from '@/components/features/product/product-control/terms-conditions/termsConditionsForm'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useRouter } from 'next/router'

const Page = () => {
  const router = useRouter()
  return (
    <DetailCard title='Terms & Conditions Details' icon={<Icons.FileClip className='text-brand size-5' />}>
      <TermsConditionsForm onSave={() => router.back()} onCancel={() => router.back()} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
