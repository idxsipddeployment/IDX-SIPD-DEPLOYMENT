import CardBorder from '@/components/ui/card/cardBorder'

interface RecapItem {
  title: string
  value: string
  change: number | null
  isPositive: boolean | null
  subtitle?: string
}

interface RecapCardProps {
  title: string
  subtitle?: string
  icon: React.ReactNode
  data: RecapItem[]
}

const RecapCard = ({ title, subtitle, icon, data }: RecapCardProps) => {
  return (
    <CardBorder className='col-span-1 h-max flex flex-col bg-greyscale-0.5 p-0'>
      <div className='p-6 space-y-6'>
        <div className='flex items-center gap-2'>
          {icon}
          <h3 className='plabs-title-semibold-14 text-greyscale-10'>
            {title}
            {subtitle && <span className='plabs-title-regular-12 ml-1 text-greyscale-7'>{subtitle}</span>}
          </h3>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          {data.map((item, index) => {
            const isOdd = data.length % 2 === 1
            const isFirst = index === 0
            const colSpanClass = isOdd && isFirst ? ' col-span-2' : ''
            return (
              <CardBorder key={index} className={`flex flex-col gap-4${colSpanClass}`}>
                <p className='plabs-body-regular-12 text-greyscale-8'>{item.title}</p>
                <div className='space-y-1'>
                  <p className='plabs-title-semibold-20 text-greyscale-10'>{item.value}</p>
                  {item.change !== null && item.isPositive !== null && (
                    <div className='flex items-center gap-1'>
                      <span className={`plabs-body-regular-12 ${item.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        {item.isPositive ? '↗' : '↘'} {item.change}%
                      </span>
                      <span
                        className={`plabs-caption-regular-10  ${item.isPositive ? 'text-green-600' : 'text-red-600'}`}
                      >
                        {item.subtitle || (item.isPositive ? 'more' : 'less') + ' than last month'}
                      </span>
                    </div>
                  )}
                </div>
              </CardBorder>
            )
          })}
        </div>
      </div>
    </CardBorder>
  )
}

export default RecapCard
