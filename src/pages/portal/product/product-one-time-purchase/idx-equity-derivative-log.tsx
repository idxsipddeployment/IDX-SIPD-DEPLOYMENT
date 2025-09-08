import { useState } from 'react'
import Link from 'next/link'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import Badge from '@/components/ui/badge'
import { Button } from '@/components/ui/button/button'
import CardBorder from '@/components/ui/card/cardBorder'
import { ProductHero } from '@/components/features/portal/product/shared/productHero'
import { SidebarNavigation } from '@/components/features/portal/product/shared/sidebarNavigation'

const Page = () => {
  const product = {
    name: 'IDX Equity & Derivative Log Data',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['Historical'],
    pricing: {
      localCompany: {
        pricePerMonth: 'IDR 3.000.000',
        distributionMethod: 'Direct',
      },
    },
  }

  const [activeSection, setActiveSection] = useState('product-fee')
  const items = [
    {
      key: 'suitable-for',
      label: 'Suitable for',
      icon: <span className='hidden' />,
    },
    {
      key: 'product-fee',
      label: 'Product Fee',
      icon: <span className='hidden' />,
    },
  ]

  return (
    <div className='flex flex-col gap-6'>
      {/* Hero Section */}
      <ProductHero tags={product.tags} name={product.name} description={product.description} />

      {/* Product Description Section */}
      <CardBorder className='flex flex-col gap-6 bg-greyscale-0'>
        <div className='flex flex-row items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ClipboardList className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Product Description</div>
          </div>

          {/* Buy Product Button */}
          <div className='flex-none'>
            <Link href='/portal/product/product-one-time-purchase/idx-equity-derivative-log/purchase'>
              <Button className='bg-brand hover:bg-brand-8 text-white px-6 py-2'>Buy Product</Button>
            </Link>
          </div>
        </div>

        <div className='flex flex-row items-start gap-6'>
          {/* Sidebar Navigation */}
          <SidebarNavigation activeSection={activeSection} setActiveSection={setActiveSection} items={items} />

          {/* Main Content */}
          <div className='flex flex-col gap-6 flex-1'>
            {activeSection === 'suitable-for' && (
              <div className='flex flex-col gap-6'>
                <div className='bg-brand text-white p-4'>
                  <h2 className='plabs-title-semibold-16'>Suitable for</h2>
                </div>
                <div className='p-6'>
                  <p className='plabs-body-regular-14 text-greyscale-8'>
                    Financial institutions, investment companies, and market data vendors requiring historical market
                    data for analysis, backtesting, and compliance purposes.
                  </p>
                </div>
              </div>
            )}

            {activeSection === 'product-fee' && (
              <div className='flex flex-col gap-6'>
                <div className='bg-brand text-white p-4'>
                  <h2 className='plabs-title-semibold-16'>Product Fee</h2>
                </div>
                <div className='border border-greyscale-3 rounded-lg p-6 bg-greyscale-1 w-[600px]'>
                  <h3 className='plabs-title-semibold-16 text-brand mb-6'>Local Company</h3>

                  <div className='space-y-4'>
                    <div className='flex justify-between items-center'>
                      <span className='plabs-body-medium-14 text-greyscale-9'>Price per Month</span>
                      <span className='plabs-title-semibold-14 text-greyscale-9'>
                        {product.pricing.localCompany.pricePerMonth}
                      </span>
                    </div>

                    <div className='pt-2 border-t border-greyscale-4'>
                      <div className='flex justify-between items-center'>
                        <span className='plabs-body-medium-14 text-greyscale-8'>Product Distribution Method :</span>
                        <span className='plabs-title-semibold-14 text-greyscale-9'>
                          {product.pricing.localCompany.distributionMethod}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Buy Product Section */}
            <div className='flex flex-col items-center gap-4 py-8'>
              <Link href='/portal/product/product-one-time-purchase/idx-equity-derivative-log/purchase'>
                <Button className='bg-brand hover:bg-brand-8 text-white px-8 py-3 plabs-title-medium-16'>
                  Buy Product
                </Button>
              </Link>
              <div className='text-center'>
                <span className='plabs-body-regular-14 text-greyscale-7'>
                  <Link href='#' className='text-brand hover:text-brand-8 underline'>
                    Contact us
                  </Link>{' '}
                  if you have any questions
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardBorder>
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
