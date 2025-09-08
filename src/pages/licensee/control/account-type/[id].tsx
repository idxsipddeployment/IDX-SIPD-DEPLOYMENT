import Dashboard from '@/components/ui/layout/dashboard'
import AccountTypeDetail from '@/components/features/licensee/licensee-control/account-type/accountTypeDetail'

const Page = () => {
  return <AccountTypeDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
