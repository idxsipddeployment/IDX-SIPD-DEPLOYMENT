import { Card, CardContent, CardHeader } from '@/components/ui/card/card'
import MultiSeriesBarChart from '@/components/ui/chart/MultiSeriesBarChart'
import ChartSection from '@/components/ui/dashboard/ChartSection'
import RecapCard from '@/components/ui/dashboard/RecapCard'
import { Icons } from '@/components/ui/icons'
import { DUMMY_CHART_DATA, DUMMY_STATS } from '@/CONSTANT/DATA/INVOICES'
import { StatsData } from '@/schemas/billing/invoices'
import { useState } from 'react'

interface InvoiceStatsProps {
  data?: StatsData
  isLoading?: boolean
}

const InvoiceStats = ({ data = DUMMY_STATS, isLoading = false }: InvoiceStatsProps) => {
  const [invoiceType, setInvoiceType] = useState<string>('issued')
  const [timeRange, setTimeRange] = useState<string>('monthly')

  const multiSeriesData = [
    {
      name: 'Subscription Fee Local',
      data: [22.5, 12, 10, 16, 12, 16, 9, 20, 26],
    },
    {
      name: 'Subscription Fee Foreign',
      data: [15, 12, 1, 0, 1, 0, 0, 0, 2],
    },
    {
      name: 'Unit of Count Local',
      data: [3, 2, 0, 0, 0, 0, 0, 2, 3],
    },
    {
      name: 'Unit of Count Foreign',
      data: [2, 0, 0, 0, 0, 0, 0, 0, 1],
    },
  ]

  const categories = ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']

  const recapData = [
    {
      title: 'Subscription Fee Local',
      value: 'IDR 7,116 B',
      change: 44.5,
      isPositive: true,
    },
    {
      title: 'Subscription Fee Foreign',
      value: 'IDR 20,567 B',
      change: 23.4,
      isPositive: false,
    },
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
  return (
    <ChartSection
      title='Insights'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      chart={<MultiSeriesBarChart series={multiSeriesData} categories={categories} />}
      recapCard={
        <RecapCard
          title='October Recap'
          subtitle='(in billion IDR)'
          icon={<Icons.BarLineChartIcon className='text-brand size-5' />}
          data={recapData}
        />
      }
      showInvoiceType={false}
      timeRange={timeRange}
      onTimeRangeChange={setTimeRange}
      showDetails={false}
    />
  )
}

export default InvoiceStats
