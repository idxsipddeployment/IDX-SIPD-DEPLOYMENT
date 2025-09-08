import { useState } from 'react'
import Layout from '@/components/compro/layout'
import ComproHero from '@/components/compro/shared/ComproHero'
import ComproProductFilter from '@/components/compro/product/ComproProductFilter'
import ComproProductGrid from '@/components/compro/product/ComproProductGrid'
import ComproProductCard from '@/components/compro/product/ComproProductCard'
import { ProductCard } from '@/components/features/portal/product/shared'

export default function IndexLicensePage() {
  const [filters, setFilters] = useState<Record<string, string[]>>({})

  const filterCategories = [
    {
      key: 'indexLicenseType',
      title: 'Index License Type',
      options: [
        { value: 'IDX', label: 'IDX' },
        { value: 'Partnership', label: 'Partnership' },
      ],
    },
  ]

  const indexLicenseProducts = [
    {
      id: 1,
      name: 'Sri Kehati',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/1',
    },
    {
      id: 2,
      name: 'IHSG',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/2',
    },
    {
      id: 3,
      name: 'LQ45',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/3',
    },
    {
      id: 4,
      name: 'IDX30',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/4',
    },
    {
      id: 5,
      name: 'KOMPAS100',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/5',
    },
    {
      id: 6,
      name: 'BISNIS27',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/6',
    },
    {
      id: 7,
      name: 'PEFINDO25',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/7',
    },
    {
      id: 8,
      name: 'IDX80',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/8',
    },
    {
      id: 9,
      name: 'IDX Value30',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/9',
    },
    {
      id: 10,
      name: 'IDX Growth30',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/10',
    },
    {
      id: 11,
      name: 'IDX Quality30',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/11',
    },
    {
      id: 12,
      name: 'IDX Momentum30',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee/12',
    },
  ]

  return (
    <Layout>
      {/* Hero Section */}
      <ComproHero title='Our Products Index License' />

      {/* Main Content Area */}
      <section className='py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='flex flex-col lg:flex-row gap-6 lg:gap-8'>
            {/* Left Column: Product Filter Sidebar */}
            <div className='lg:w-80 flex-shrink-0 order-1 lg:order-1'>
              <ComproProductFilter
                filters={filters}
                onFiltersChange={setFilters}
                filterCategories={filterCategories}
                title='Product Filter'
              />
            </div>

            {/* Right Column: Product Grid */}
            <div className='flex-1 order-2 lg:order-2'>
              <ComproProductGrid
                productData={indexLicenseProducts}
                filters={filters}
                searchPlaceholder='Search Product'
                CardComponent={ProductCard}
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
