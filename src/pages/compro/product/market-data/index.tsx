import { useState } from 'react'
import Layout from '@/components/compro/layout'
import ComproHero from '@/components/compro/shared/ComproHero'
import ComproProductFilter from '@/components/compro/product/ComproProductFilter'
import ComproProductGrid from '@/components/compro/product/ComproProductGrid'
import ComproProductCard from '@/components/compro/product/ComproProductCard'
import { ProductCard } from '@/components/features/portal/product/shared'

export default function MarketDataPage() {
  const [filters, setFilters] = useState<Record<string, string[]>>({})

  const filterCategories = [
    {
      key: 'productType',
      title: 'Product Type',
      options: [
        { value: 'IDX Market Data', label: 'IDX Market Data' },
        { value: 'IDX Market Data Historical', label: 'IDX Market Data Historical' },
      ],
    },
    {
      key: 'usagePurpose',
      title: 'Usage Purpose',
      options: [
        { value: 'Display', label: 'Display' },
        { value: 'Non - Display', label: 'Non - Display' },
      ],
    },
    {
      key: 'distributionMethod',
      title: 'Distribution Method',
      options: [
        { value: 'Direct', label: 'Direct' },
        { value: 'Indirect', label: 'Indirect' },
      ],
    },
    {
      key: 'timeDistribution',
      title: 'Time of Distribution',
      options: [
        { value: 'Real-Time', label: 'Real-Time' },
        { value: 'Delayed', label: 'Delayed' },
        { value: 'EoD', label: 'EoD' },
      ],
    },
    {
      key: 'marketCategory',
      title: 'Market Category',
      options: [
        { value: 'Equity', label: 'Equity' },
        { value: 'Derivative', label: 'Derivative' },
        { value: 'Bonds', label: 'Bonds' },
      ],
    },
  ]

  const marketDataProducts = [
    {
      id: 1,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Display'],
      detailLink: '/compro/product/market-data/1',
    },
    {
      id: 2,
      name: 'IDX Equity & Derivative Log Data',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data Historical'],
      detailLink: '/compro/product/market-data/2',
    },
    {
      id: 3,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Non - Display'],
      detailLink: '/compro/product/market-data/3',
    },
    {
      id: 4,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Non - Display'],
      detailLink: '/compro/product/market-data/4',
    },
    {
      id: 5,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Display'],
      detailLink: '/compro/product/market-data/5',
    },
    {
      id: 6,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Non - Display'],
      detailLink: '/compro/product/market-data/6',
    },
    {
      id: 7,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Display'],
      detailLink: '/compro/product/market-data/7',
    },
    {
      id: 8,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Display'],
      detailLink: '/compro/product/market-data/8',
    },
    {
      id: 9,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Non - Display'],
      detailLink: '/compro/product/market-data/9',
    },
    {
      id: 10,
      name: 'IDX Equity & Derivative Log Data',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data Historical', 'Display'],
      detailLink: '/compro/product/market-data/10',
    },
    {
      id: 11,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Non - Display'],
      detailLink: '/compro/product/market-data/11',
    },
    {
      id: 12,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Display'],
      detailLink: '/compro/product/market-data/12',
    },
  ]

  return (
    <Layout>
      {/* Hero Section */}
      <ComproHero title='Our Products Market Data' />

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
                productData={marketDataProducts}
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
