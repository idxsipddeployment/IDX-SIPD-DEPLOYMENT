import Dashboard from '@/components/ui/layout/dashboard'
import ProductDataTable from '@/components/features/product/product-data/productDataTable'
import ProductDataCustomProductTable from '@/components/features/product/product-data/productDataCustomProductTable'
import ProductDataInsightsSection from '@/components/features/product/product-data/productDataInsightsSection'
import ProductUnderReviewTable from '@/components/features/product/productUnderReviewTable'
import ProductHistoryLogTable from '@/components/features/product/productHistoryLogTable'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ProductDataInsightsSection />
      <ProductDataTable />
      <ProductDataCustomProductTable />
      <ProductUnderReviewTable />
      <ProductHistoryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
