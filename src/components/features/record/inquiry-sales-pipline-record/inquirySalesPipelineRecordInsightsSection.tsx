import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import CardStats from '@/components/ui/card/cardStats'
import CardBarChart from '@/components/ui/card/cardBarChart'

const statsData = [
  {
    title: 'Completed',
    value: 237,
    unit: 'Inquiries',
    change: 2.15,
    icon: <Icons.ClipboardList className='text-greyscale-6 size-5' />,
  },
  {
    title: 'New Record',
    value: 237,
    unit: 'Inquiries',
    change: 2.15,
    icon: <Icons.ClipboardList className='text-greyscale-6 size-5' />,
  },
  {
    title: 'On Progress',
    value: 12,
    unit: 'Inquiries',
    change: 2.15,
    icon: <Icons.ClipboardList className='text-greyscale-6 size-5' />,
  },
  {
    title: 'Spam or Cancel',
    value: 12,
    unit: 'Inquiries',
    change: 2.15,
    icon: <Icons.ClipboardList className='text-greyscale-6 size-5' />,
  },
]

const chartData = [18, 24, 30, 27, 22] // Example data for Dimas, Budi, Kemal, Pandu, Fikry
const chartCategories = ['Dimas', 'Budi', 'Kemal', 'Pandu', 'Fikry']

const InquirySalesPipelineRecordInsightsSection = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 col-span-2'>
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
      <div className='col-span-2'>
        <CardBarChart
          title='Inquiry Record'
          series={[{ name: 'Inquiries', data: chartData }]}
          categories={chartCategories}
          height={300}
          colors={['#667085']}
          columnWidth='60%'
          className='max-w-full'
        />
      </div>
    </div>
  )
}

export default InquirySalesPipelineRecordInsightsSection
