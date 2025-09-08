import { PicInfo } from '@/components/features/portal/profile/pic/picInfo'
import { PicLog } from '@/components/features/portal/profile/pic/picLog'
import Dashboard from '@/components/ui/layout/portalDashboard'

const PicDetailPage = () => {
  return (
    <div className='space-y-6'>
      <PicInfo />
      <PicLog />
    </div>
  )
}

PicDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default PicDetailPage
