import { useState } from 'react'
import PortalDashboard from '@/components/ui/layout/portalDashboard'
import {
  PortalHero,
  AlertBanner,
  InvoiceRecap,
  ProductSubscriptionTable,
  ProductPurchaseTable,
  RecommendedProducts,
} from '@/components/features/portal'
import { Icons } from '@/components/ui/icons'

const PortalPage = () => {
  const [currentDate] = useState(() => {
    const now = new Date()
    return {
      day: now.toLocaleDateString('en-US', { weekday: 'long' }),
      date: now.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
      time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    }
  })

  return (
    <div className='flex flex-col gap-6'>
      {/* Hero Section */}
      <PortalHero
        title='Welcome Company XYZ to IDX Portal Data'
        subtitle='You are login as a Main PIC Account'
        description='Check and track your subscription for Company XYZ in IDX Portal Data product here.'
        accountType='Main PIC Account'
      />

      {/* Alert Banners */}
      <div className='flex flex-col gap-4'>
        <AlertBanner
          type='warning'
          title='Trading Holiday, Indonesia Independence Day'
          description="We're going to have a trading holiday on 17 August 2025, please contact your PIC for document that need to be done on that day"
        />
        <AlertBanner
          type='error'
          title='Report your Unit of Count'
          description='Please report before 20 July 2025, or you will be charged from your previous Unit of Count report.'
          actionButton='See Details'
        />
      </div>

      {/* Invoice Recap */}
      <InvoiceRecap />

      {/* Product Subscription and Purchase Section */}
      <div className='bg-white rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-2 mb-6'>
          <Icons.FolderIcon className='w-6 h-6 text-brand' />
          <h2 className='text-xl font-semibold text-greyscale-10'>Product Subscription and Purchase</h2>
        </div>

        {/* Alert within section */}
        <div className='bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center'>
                <span className='text-white text-xs font-bold'>!</span>
              </div>
              <span className='text-orange-800 font-medium'>
                Company XYZ Sri Kehati Your product is still in progress, please confirm to via email to your PIC for
                the latest information
              </span>
            </div>
            <button className='text-orange-600 hover:text-orange-700 font-medium'>See Details</button>
          </div>
        </div>

        {/* Tables */}
        <div className='space-y-6'>
          <ProductSubscriptionTable />
          <ProductPurchaseTable />
        </div>
      </div>

      {/* Recommended Products */}
      <RecommendedProducts />
    </div>
  )
}

PortalPage.getLayout = function getLayout(page: any) {
  return <PortalDashboard>{page}</PortalDashboard>
}

export default PortalPage
