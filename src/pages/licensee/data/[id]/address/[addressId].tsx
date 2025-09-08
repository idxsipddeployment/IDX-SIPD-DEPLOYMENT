import Dashboard from '@/components/ui/layout/dashboard'
import AddressDetail from '@/components/features/licensee/licensee-data/address/addressDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <AddressDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
