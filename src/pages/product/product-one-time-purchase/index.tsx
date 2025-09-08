import OneTimePurchaseInsightsSection from '@/components/features/product/product-one-time-purchase/oneTimePurchaseInsightsSection'
import OneTimePurchaseOnDemandTable from '@/components/features/product/product-one-time-purchase/oneTimePurchaseOnDemandTable'
import OneTimePurchaseHistoricalOrderTable from '@/components/features/product/product-one-time-purchase/oneTimePurchaseHistoricalOrderTable'
import OneTimePurchaseOnDemandOrderTable from '@/components/features/product/product-one-time-purchase/oneTimePurchaseOnDemandOrderTable'
import ProductHistoryLogTable from '@/components/features/product/productHistoryLogTable'
import ProductUnderReviewTable from '@/components/features/product/productUnderReviewTable'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <OneTimePurchaseInsightsSection />
      <OneTimePurchaseOnDemandTable />
      <OneTimePurchaseHistoricalOrderTable />
      <OneTimePurchaseOnDemandOrderTable />
      <ProductUnderReviewTable />
      <ProductHistoryLogTable />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
