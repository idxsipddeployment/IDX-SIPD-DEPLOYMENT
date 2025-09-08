import UserEmailDatabaseTable from '@/components/features/record/user-email-database/userEmailDatabaseTable'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <UserEmailDatabaseTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
