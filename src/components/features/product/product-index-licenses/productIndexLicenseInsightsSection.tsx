import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import CardStats from '@/components/ui/card/cardStats'
import CardBarChart from '@/components/ui/card/cardBarChart'

const statsData = [
  {
    title: 'Licensee Number',
    value: 237,
    unit: 'Licensee',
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

const chartCategories = [
  'ESG Sector L...',
  'IHSG',
  'Sri Kehati',
  'ESG Sector L...',
  'IHSG',
  'Sri Kehati',
  'ESG Sector L...',
  'IHSG',
]
const chartData = [15, 12, 18, 15, 10, 15, 17, 12] // Example data from the image

const ProductIndexLicenseInsightsSection = () => {
  return (
    <DetailCard title='Insights' icon={<Icons.FolderIcon className='text-brand size-6' />}>
      <div className='flex flex-col md:flex-row gap-6'>
        <div className='flex flex-col gap-4 w-full max-w-[342px]'>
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
          title='Index Licensee Name'
          series={[{ name: 'Licensee Count', data: chartData }]}
          categories={chartCategories}
          height={300}
          colors={['#667085']}
          columnWidth='60%'
          className='max-w-full'
        />
      </div>
    </DetailCard>
  )
}

export default ProductIndexLicenseInsightsSection
