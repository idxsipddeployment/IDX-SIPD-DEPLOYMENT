import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import CardStats from '@/components/ui/card/cardStats'

const statsData = [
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
    title: 'Completed',
    value: 237,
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

const ApprovalRecordInsightsSection = () => {
  return (
    <DetailCard title='Insights' icon={<Icons.FolderIcon className='text-brand size-6' />}>
      <div className='flex flex-col md:flex-row gap-6'>
        <div className='flex flex-row flex-wrap gap-4 w-full'>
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
      </div>
    </DetailCard>
  )
}

export default ApprovalRecordInsightsSection
