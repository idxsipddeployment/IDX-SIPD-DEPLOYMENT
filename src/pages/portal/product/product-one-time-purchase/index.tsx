import { useState } from 'react'
import Link from 'next/link'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import ProductOneTimePurchaseFilter from '@/components/features/portal/product/product-one-time-purchase/productOneTimePurchaseFilter'
import ProductOneTimePurchaseGrid from '@/components/features/portal/product/product-one-time-purchase/productOneTimePurchaseGrid'

const Page = () => {
  const [filters, setFilters] = useState<Record<string, string[]>>({})

  return (
    <div className='flex flex-col gap-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Product One Time Purchase</div>
        </div>
        <Link href='/portal/product/product-one-time-purchase/request'>
          <Button className='bg-brand hover:bg-brand-8 text-white'>Request Product</Button>
        </Link>
      </div>

      {/* Main Content */}
      <div className='flex items-start gap-6'>
        <ProductOneTimePurchaseFilter filters={filters} onFiltersChange={setFilters} />
        <ProductOneTimePurchaseGrid filters={filters} />
      </div>
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
