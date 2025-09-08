import { AddressInfo } from '@/components/features/portal/profile/address/addressInfo'
import { AddressLog } from '@/components/features/portal/profile/address/addressLog'
import Dashboard from '@/components/ui/layout/portalDashboard'

const AddressDetailPage = () => {
  return (
    <div className='space-y-6'>
      <AddressInfo />
      <AddressLog />
    </div>
  )
}

AddressDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default AddressDetailPage
