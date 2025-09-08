import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import ProductDataFilter from '@/components/features/portal/product/product-data/productFilter'
import ProductDataGrid from '@/components/features/portal/product/product-data/productGrid'

const Page = () => {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({})

  const handleFiltersChange = (filters: Record<string, string[]>) => {
    setActiveFilters(filters)
  }

  return (
    <div className='flex items-start gap-6'>
      <ProductDataFilter filters={activeFilters} onFiltersChange={handleFiltersChange} />
      <ProductDataGrid filters={activeFilters} isPortal={true} />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
