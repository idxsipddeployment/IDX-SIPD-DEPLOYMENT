import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import ProductIndexLicenseFilter from '@/components/features/portal/product/product-index-license/productIndexLicenseFilter'
import ProductIndexLicenseGrid from '@/components/features/portal/product/product-index-license/productIndexLicenseGrid'

const Page = () => {
  const [filters, setFilters] = useState<Record<string, string[]>>({})

  return (
    <div className='flex flex-row gap-6'>
      <ProductIndexLicenseFilter filters={filters} onFiltersChange={setFilters} />
      <ProductIndexLicenseGrid filters={filters} />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
