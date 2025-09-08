import Dashboard from '@/components/ui/layout/dashboard'
import TermsConditionsDetail from '@/components/features/product/product-control/terms-conditions/termsConditionsDetail'
import LogTable from '@/components/features/product/product-control/logTable'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <TermsConditionsDetail />
      <LogTable title='Terms & Conditions Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
