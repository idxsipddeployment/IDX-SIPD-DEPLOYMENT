import Dashboard from '@/components/ui/layout/dashboard'
import AccountTypeTable from '@/components/features/licensee/licensee-control/account-type/accountTypeTable'
import LicenseeControlLayout from '@/components/features/licensee/licensee-control/licenseeControlLayout'
import LicenseeControlUnderReview from '@/components/features/licensee/licensee-control/licenseeControlUnderReview'

const Page = () => {
  return (
    <LicenseeControlLayout>
      <AccountTypeTable />
      <LicenseeControlUnderReview />
    </LicenseeControlLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
