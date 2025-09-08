import Dashboard from '@/components/ui/layout/dashboard'
import PICDetail from '@/components/features/licensee/licensee-data/pic/picDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <PICDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
