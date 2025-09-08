import Dashboard from '@/components/ui/layout/dashboard'
import ManualBillingTable from '@/components/features/guide-help/manual-book/manual-billing/manualBillingTable'
import ManualBookLayout from '@/components/features/guide-help/manual-book/manualBookLayout'
import ManualBookUnderReviewTable from '@/components/features/guide-help/manual-book/manualBookUnderReviewTable'

const Page = () => {
  return (
    <ManualBookLayout>
      <ManualBillingTable />
      <ManualBookUnderReviewTable />
    </ManualBookLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
