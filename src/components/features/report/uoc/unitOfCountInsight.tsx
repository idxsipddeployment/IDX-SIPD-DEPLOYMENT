import { Icons } from '@/components/ui/icons'
import ChartSection from '@/components/ui/dashboard/ChartSection'
import MultiSeriesBarChart from '@/components/ui/chart/MultiSeriesBarChart'
import { useState } from 'react'
import RecapCard from '@/components/ui/dashboard/RecapCard'

const multiSeriesData = [
  { name: 'UoC', data: [15, 12, 15, 12, 15, 12, 15, 12] },
  { name: 'UoC SID', data: [10, 8, 10, 8, 10, 8, 10, 8] },
  { name: 'Public Display Board', data: [3, 3, 3, 3, 3, 3, 3, 3] },
]

const categories = ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']

const recapData = [
  {
    title: 'Unit of Count Local',
    value: 'IDR 3,116 B',
    change: 13.4,
    isPositive: true,
  },
  {
    title: 'Unit of Count Foreign',
    value: 'IDR 5,116 B',
    change: 10.2,
    isPositive: false,
  },
]

const UnitOfCountInsight = () => {
  const [timeRange, setTimeRange] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <ChartSection
      title='Insights'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      chart={<MultiSeriesBarChart series={multiSeriesData} categories={categories} />}
      recapCard={
        <RecapCard
          title='April Recap'
          subtitle='(in billion IDR)'
          icon={<Icons.BarLineChartIcon className='text-brand size-5' />}
          data={recapData}
        />
      }
      showInvoiceType={false}
      timeRange={timeRange}
      onTimeRangeChange={(value: string) => setTimeRange(value as 'monthly' | 'yearly')}
      showDetails={false}
    />
  )
}

export default UnitOfCountInsight
