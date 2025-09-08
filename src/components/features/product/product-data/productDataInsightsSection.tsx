import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import CardStats from '@/components/ui/card/cardStats'
import CardBarChart from '@/components/ui/card/cardBarChart'

const statsData = [
  {
    title: 'Total Active Product',
    value: 237,
    unit: 'Product',
    change: 2.15,
    icon: <Icons.ClipboardList className='text-greyscale-6 size-5' />,
  },
  {
    title: 'Product Under Review',
    value: 12,
    unit: 'Product',
    change: 2.15,
    icon: <Icons.ClipboardList className='text-greyscale-6 size-5' />,
  },
]

const chartData = [15, 12] // Example data for Display and Non Display

const ProductDataInsightsSection = () => {
  return (
    <DetailCard title='Insights' icon={<Icons.FolderIcon className='text-brand size-6' />}>
      <div className='flex flex-col md:flex-row gap-6'>
        <div className='flex flex-col gap-4  w-full max-w-[342px]'>
          {statsData.map((stat, idx) => (
            <CardStats
              key={idx}
              title={stat.title}
              value={stat.value}
              unit={stat.unit}
              icon={stat.icon}
              percentage={stat.change}
            />
          ))}
        </div>
        <CardBarChart
          title='Licensee Product : Usage Purpose'
          series={[{ name: 'Product Count', data: chartData }]}
          categories={['Display', 'Non Display']}
          height={300}
          colors={['#667085', '#6D2222']}
          columnWidth='60%'
          className='max-w-full'
        />
      </div>
    </DetailCard>
  )
}

export default ProductDataInsightsSection
