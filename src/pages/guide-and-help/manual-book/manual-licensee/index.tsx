import Dashboard from '@/components/ui/layout/dashboard'
import ManualLicenseeTable from '@/components/features/guide-help/manual-book/manual-licensee/manualLicenseeTable'
import ManualBookLayout from '@/components/features/guide-help/manual-book/manualBookLayout'
import ManualBookUnderReviewTable from '@/components/features/guide-help/manual-book/manualBookUnderReviewTable'

const Page = () => {
  return (
    <ManualBookLayout>
      <ManualLicenseeTable />
      <ManualBookUnderReviewTable />
    </ManualBookLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
