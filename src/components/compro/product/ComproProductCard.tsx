import Link from 'next/link'
import Badge from '@/components/ui/badge'

interface ComproProductCardProps {
  id: number
  name: string
  description: string
  tags: string[]
  detailLink: string
}

const ComproProductCard = ({ id, name, description, tags, detailLink }: ComproProductCardProps) => {
  return (
    <div className='bg-white rounded-lg sm:rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
      {/* Chart/Image Section */}
      <div className='h-32 sm:h-40 lg:h-48 bg-gray-900 p-3 sm:p-4 flex items-center justify-center relative'>
        <div className='w-full h-full bg-gray-800 rounded-lg p-2 sm:p-3'>
          <div className='w-full h-full bg-black rounded-lg relative overflow-hidden'>
            {/* Candlestick Chart Simulation */}
            <div className='absolute inset-0 p-1 sm:p-2'>
              <div className='w-full h-full flex items-end justify-between space-x-0.5 sm:space-x-1'>
                {/* Candlesticks */}
                {[...Array(20)].map((_, i) => (
                  <div key={i} className='flex flex-col items-center space-y-0.5 sm:space-y-1'>
                    {/* Wick */}
                    <div
                      className={`w-0.5 h-${Math.floor(Math.random() * 8) + 2} ${
                        Math.random() > 0.6 ? 'bg-green-400' : 'bg-red-400'
                      }`}
                    ></div>
                    {/* Body */}
                    <div
                      className={`w-1.5 sm:w-2 h-${Math.floor(Math.random() * 4) + 1} ${
                        Math.random() > 0.6 ? 'bg-green-400' : 'bg-red-400'
                      } rounded-sm`}
                    ></div>
                  </div>
                ))}
              </div>
              {/* Overlay Lines */}
              <div className='absolute bottom-2 sm:bottom-4 left-1 sm:left-2 right-1 sm:right-2'>
                <div className='w-full h-0.5 bg-blue-400 rounded-full mb-0.5 sm:mb-1'></div>
                <div className='w-full h-0.5 bg-yellow-400 rounded-full mb-0.5 sm:mb-1'></div>
                <div className='w-full h-0.5 bg-cyan-400 rounded-full'></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tags positioned at top-right of chart area */}
        <div className='absolute top-2 sm:top-4 right-2 sm:right-4 flex flex-wrap gap-0.5 sm:gap-1'>
          {tags.map((tag, index) => (
            <Badge key={index} className='bg-white/20 text-white text-xs'>
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className='p-4 sm:p-6'>
        <h3 className='text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3'>{name}</h3>
        <p className='text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed'>{description}</p>
        <Link
          href={detailLink}
          className='inline-block bg-white border border-gray-800 text-gray-800 px-3 sm:px-4 py-2 sm:py-3 rounded-full hover:bg-gray-800 hover:text-white transition-colors font-medium text-sm sm:text-base'
        >
          See Details
        </Link>
      </div>
    </div>
  )
}

export default ComproProductCard
