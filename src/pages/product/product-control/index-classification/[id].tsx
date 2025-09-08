import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import PassiveFundDetail from '@/components/features/product/product-control/index-classification/passiveFundDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <PassiveFundDetail />
      <LogTable title='Index Classification Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
