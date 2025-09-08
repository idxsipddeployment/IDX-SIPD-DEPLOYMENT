import Dashboard from '@/components/ui/layout/dashboard'

import UnitOfCountDetail from '@/components/features/report/uoc/unitOfCountDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <UnitOfCountDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
