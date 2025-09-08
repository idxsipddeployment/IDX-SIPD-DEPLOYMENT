import Dashboard from '@/components/ui/layout/dashboard'

import UserEmailDatabaseDetail from '@/components/features/record/user-email-database/userEmailDatabaseDetail'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <UserEmailDatabaseDetail />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
