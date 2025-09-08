import { useState } from 'react'
import Link from 'next/link'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import Badge from '@/components/ui/badge'
import { Button } from '@/components/ui/button/button'
import { PRODUCT_INDEX_LICENSE_DETAIL_DATA } from '@/CONSTANT/DATA/PRODUCT_INDEX_LICENSE'
import CardBorder from '@/components/ui/card/cardBorder'
import { ProductHero } from '@/components/features/portal/product/shared/productHero'
import { SidebarNavigation } from '@/components/features/portal/product/shared/sidebarNavigation'

const Page = () => {
  const product = PRODUCT_INDEX_LICENSE_DETAIL_DATA
  const [activeSection, setActiveSection] = useState('suitable-for')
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

          {/* Subscribe Button */}
          <div className='flex-none'>
            <Link href='/portal/product/product-index-license/sri-kehati/subscribe'>
              <Button className='bg-brand hover:bg-brand-8 text-white px-6 py-2'>Subscribe</Button>
            </Link>
          </div>
        </div>

        <div className='flex flex-row items-start gap-6'>
          {/* Sidebar Navigation */}
          <SidebarNavigation activeSection={activeSection} setActiveSection={setActiveSection} items={items} />

          {/* Main Content */}
          <div className='flex flex-col gap-6 flex-1'>
            {/* Product Fee Section */}
            <div className='flex flex-col gap-6'>
              <div className='bg-brand text-white p-4'>
                <h2 className='plabs-title-semibold-16'>Product Fee</h2>
              </div>
              <div className='border border-greyscale-3 rounded-lg p-6 bg-greyscale-1 w-[600px]'>
                <h3 className='plabs-title-semibold-16 text-brand mb-6'>Local Company</h3>

                <div className='space-y-4'>
                  <div className='flex justify-between items-center'>
                    <span className='plabs-body-medium-14 text-greyscale-9'>Active Fund</span>
                    <span className='plabs-title-semibold-14 text-greyscale-9'>
                      {product.pricing.localCompany.activeFund}
                    </span>
                  </div>
                </div>

                <div className='mt-6 pt-4 border-t border-greyscale-4'>
                  <h4 className='plabs-title-medium-14 text-red-600 mb-4'>Asset Under Management Fee</h4>
                  <div className='space-y-3'>
                    <div className='grid grid-cols-2 gap-4'>
                      <div className='plabs-body-medium-12 text-greyscale-8'>
                        Average Asset Under Management
                        <br />
                        (AUM) / Quarter
                      </div>
                      <div className='plabs-body-medium-12 text-greyscale-8'>Licensee fee / Quarter</div>
                    </div>

                    {product.pricing.localCompany.assetUnderManagementFee.map((item, index) => (
                      <div key={index} className='grid grid-cols-2 gap-4 p-3 bg-greyscale-2 rounded'>
                        <div className='plabs-body-regular-12 text-greyscale-8'>{item.range}</div>
                        <div className='plabs-body-regular-12 text-greyscale-8'>{item.fee}</div>
                      </div>
                    ))}

                    <div className='text-center mt-4'>
                      <span className='plabs-body-regular-12 text-greyscale-8'>
                        {product.pricing.localCompany.minimumMaximum}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscribe Now Section */}
            <div className='flex flex-col items-center gap-4 py-8'>
              <Link href='/portal/product/product-index-license/sri-kehati/subscribe'>
                <Button className='bg-brand hover:bg-brand-8 text-white px-8 py-3 plabs-title-medium-16'>
                  Subscribe Now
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
