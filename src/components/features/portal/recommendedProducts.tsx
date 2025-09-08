import { Icons } from '@/components/ui/icons'
import ProductCard from '@/components/features/portal/product/shared/ProductCard'

const RecommendedProducts = () => {
  const recommendedProducts = [
    {
      id: 1,
      name: 'Sri Kehati',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Index License', 'IDX'],
      detailLink: '/portal/product/sri-kehati',
    },
    {
      id: 2,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Display'],
      detailLink: '/portal/product/idx-itch-total-view',
    },
    {
      id: 3,
      name: 'IDX Equity & Derivative Log Data',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Historical'],
      detailLink: '/portal/product/idx-equity-derivative-log',
    },
    {
      id: 4,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data', 'Non-Display'],
      detailLink: '/portal/product/idx-non-display',
    },
  ]

  return (
    <div className='bg-white rounded-xl p-6 shadow-sm'>
      <div className='flex items-center gap-2 mb-6'>
        <Icons.ContractIcon className='w-5 h-5 text-brand' />
        <h2 className='text-xl font-semibold text-greyscale-10'>Recommended for You</h2>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {recommendedProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            tags={product.tags}
            detailLink={product.detailLink}
          />
        ))}
      </div>
    </div>
  )
}

export default RecommendedProducts
