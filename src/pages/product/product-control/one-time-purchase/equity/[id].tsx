import Dashboard from '@/components/ui/layout/dashboard'
import LogTable from '@/components/features/product/product-control/logTable'
import MarketEquityDetail from '@/components/features/product/product-control/one-time-purchase/marketEquityDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <MarketEquityDetail />
      <LogTable title='Market Data Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
