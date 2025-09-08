import { useState } from 'react'
import Link from 'next/link'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { PRODUCT_DETAIL_DATA } from '@/CONSTANT/DATA/PRODUCT_DATA'
import CardBorder from '@/components/ui/card/cardBorder'
import { ProductHero } from '@/components/features/portal/product/shared/productHero'
import { SidebarNavigation } from '@/components/features/portal/product/shared/sidebarNavigation'

const Page = () => {
  const product = PRODUCT_DETAIL_DATA
  const [activeSection, setActiveSection] = useState('data-provided')
  const items = [
    {
      key: 'data-provided',
      label: 'Data Provided',
      icon: <span className='hidden' />,
    },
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
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Product Description</div>
          </div>

          {/* Subscribe Button */}
          <div className='flex-none'>
            <Link href='/portal/product/product-data/idx-itch-total-view/subscribe'>
              <Button className='bg-brand hover:bg-brand-8 text-white px-6 py-2'>Subscribe</Button>
            </Link>
          </div>
        </div>

        <div className='flex flex-row items-start gap-6'>
          {/* Sidebar Navigation */}
          <SidebarNavigation activeSection={activeSection} setActiveSection={setActiveSection} items={items} />

          {/* Main Content */}
          <div className='flex flex-col gap-6 flex-1'>
            {/* Data Provided Section */}
            <div className='flex flex-col gap-6'>
              <div className='bg-brand text-white p-4'>
                <h2 className='plabs-title-semibold-16'>Data Provided</h2>
              </div>
              <div className='bg-white p-0'>
                <table className='w-full border border-greyscale-3 rounded-lg'>
                  <tbody>
                    {product.dataProvided
                      .reduce((rows, item, index) => {
                        const chunkIndex = Math.floor(index / 3)
                        if (!rows[chunkIndex]) {
                          rows[chunkIndex] = []
                        }
                        rows[chunkIndex].push(item)
                        return rows
                      }, [] as string[][])
                      .map((row, rowIndex) => (
                        <tr key={rowIndex} className='border-b border-greyscale-3 last:border-b-0'>
                          {row.map((item, cellIndex) => (
                            <td key={cellIndex} className='p-4 text-center border-r border-greyscale-3 last:border-r-0'>
                              <span className='plabs-body-regular-14 text-greyscale-8'>{item}</span>
                            </td>
                          ))}
                          {/* Fill empty cells if row has less than 3 items */}
                          {row.length < 3 &&
                            Array.from({ length: 3 - row.length }).map((_, emptyIndex) => (
                              <td
                                key={`empty-${emptyIndex}`}
                                className='p-4 border-r border-greyscale-3 last:border-r-0'
                              ></td>
                            ))}
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Download Sample Data Button */}
            <div className='flex justify-center py-4'>
              <Button className='bg-brand hover:bg-brand-8 text-white px-8 py-3'>Download Product Sample Data</Button>
            </div>

            {/* Product Fee Section */}
            <div className='flex flex-col gap-6'>
              <div className='bg-brand text-white p-4'>
                <h2 className='plabs-title-semibold-16'>Product Fee</h2>
              </div>
              <div className='border border-greyscale-3 rounded-lg p-6 bg-greyscale-1 w-[400px]'>
                <h3 className='plabs-title-semibold-16 text-brand mb-6'>Local Company</h3>

                <div className='space-y-4'>
                  <div className='flex justify-between items-center'>
                    <span className='plabs-body-medium-14 text-greyscale-9'>Main Fee</span>
                    <span className='plabs-title-semibold-14 text-greyscale-9'>
                      {product.pricing.localCompany.mainFee}
                    </span>
                  </div>

                  <div className='flex justify-between items-center'>
                    <span className='plabs-body-medium-14 text-greyscale-9'>Additional Fee</span>
                    <span className='plabs-title-semibold-14 text-greyscale-9'>
                      {product.pricing.localCompany.additionalFee}
                    </span>
                  </div>
                </div>

                <div className='mt-6 pt-4 border-t border-greyscale-4 text-center'>
                  <span className='plabs-body-regular-14 text-greyscale-8'>
                    Product Distribution Method : <strong>{product.pricing.localCompany.distributionMethod}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Subscribe Now Section */}
            <div className='flex flex-col items-center gap-4 py-8'>
              <Link href='/portal/product/product-data/idx-itch-total-view/subscribe'>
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
