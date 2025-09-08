import Dashboard from '@/components/ui/layout/dashboard'
import OnDemandCellsDetail from '@/components/features/product/product-control/one-time-purchase/onDemandCellsDetail'
import LogTable from '@/components/features/product/product-control/logTable'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <OnDemandCellsDetail />
      <LogTable title='On Demand Price Cells Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
