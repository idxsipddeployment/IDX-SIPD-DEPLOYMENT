import ProductIndexLicenseTable from '@/components/features/product/product-index-licenses/productIndexLicenseTable'
import Dashboard from '@/components/ui/layout/dashboard'
import ProductHistoryLogTable from '@/components/features/product/productHistoryLogTable'
import ProductUnderReviewTable from '@/components/features/product/productUnderReviewTable'
import ProductIndexLicenseInsightsSection from '@/components/features/product/product-index-licenses/productIndexLicenseInsightsSection'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ProductIndexLicenseInsightsSection />
      <ProductIndexLicenseTable />
      <ProductUnderReviewTable />
      <ProductHistoryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
