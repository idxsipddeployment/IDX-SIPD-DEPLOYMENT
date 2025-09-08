import Dashboard from '@/components/ui/layout/dashboard'
import LogTable from '@/components/features/product/product-control/logTable'
import ManualLicenseeDetail from '@/components/features/guide-help/manual-book/manual-licensee/manualLicenseeDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ManualLicenseeDetail />
      <LogTable title='Terms & Conditions Log' />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
