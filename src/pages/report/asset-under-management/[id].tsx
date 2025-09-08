import Dashboard from '@/components/ui/layout/dashboard'

import AumDetail from '@/components/features/report/aum/aumDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <AumDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
