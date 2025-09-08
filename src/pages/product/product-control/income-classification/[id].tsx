import Dashboard from '@/components/ui/layout/dashboard'

import LogTable from '@/components/features/product/product-control/logTable'
import IncomeClassificationDetail from '@/components/features/product/product-control/income-classification/incomeClassificationDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <IncomeClassificationDetail />
      <LogTable title='Income Classification Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
