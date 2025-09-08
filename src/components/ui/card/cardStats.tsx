import { cn } from '@/lib/utils'
import { Icons } from '../icons'

interface CardStatsProps {
  title: string
  value: number
  unit: string
  icon: React.ReactNode
  percentage: number
}

const CardStats = ({ title, value, unit, icon, percentage = 0 }: CardStatsProps) => {
  const isPositive = percentage > 0

  return (
    <div className='bg-greyscale-0 border border-greyscale-2 rounded-xl p-5 flex flex-col justify-between min-h-[186px] w-full max-w-[342px]'>
      <div className='w-full flex items-start justify-between gap-4'>
        <div className='w-[40px] h-[40px] bg-greyscale-1 border border-greyscale-3 text-greyscale-8 flex items-center justify-center'>
          {icon}
        </div>
        <div
          className={cn(
            'w-full max-w-[74px] h-[24px] rounded-3xl px-3 py-1 flex items-center gap-2 plabs-caption-regular-12',
            isPositive ? 'bg-green-1 text-green-7' : 'bg-red-1 text-red-7',
          )}
        >
          <div className={cn('w-2 h-2 flex-none rounded-full', isPositive ? 'bg-green-6' : 'bg-red-6')}></div>
          {percentage}%
        </div>
      </div>
      <div className='flex  items-end justify-between'>
        <div className='flex flex-col gap-2'>
          <div className='plabs-caption-medium-14 text-greyscale-8'>{title}</div>
          <div className='flex items-center gap-2'>
            <div className='plabs-headline-semibold-36 text-greyscale-10'>{value}</div>
            <div className='plabs-caption-regular-16 text-greyscale-5'>{unit}</div>
          </div>
        </div>
        <Icons.CardStatBar />
      </div>
    </div>
  )
}

export default CardStats
