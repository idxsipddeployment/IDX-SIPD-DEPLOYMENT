import Dashboard from '@/components/ui/layout/dashboard'
import UserTable from '@/components/features/setting/user/userTable'

const Page = () => {
  return <UserTable />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
