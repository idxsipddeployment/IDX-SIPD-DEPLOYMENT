import MultiSeriesBarChart from '@/components/ui/chart/MultiSeriesBarChart'
import LicenseeBarChart from '@/components/ui/chart/LicenseeBarChart'
import Dashboard from '@/components/ui/layout/dashboard'
import { Icons } from '@/components/ui/icons'
import ChartSection from '@/components/ui/dashboard/ChartSection'
import RecapCard from '@/components/ui/dashboard/RecapCard'
import { useState } from 'react'

const HomePage = () => {
  const [invoiceType, setInvoiceType] = useState<string>('issued')
  const [timeRange, setTimeRange] = useState<string>('monthly')
  const [activeFilterTab, setActiveFilterTab] = useState<string>('licensee')

  // Revenue Report Data
  const revenueData = [
    {
      name: 'Invoice Issued',
      data: [15.2, 40.2, 12.8, 18.5, 22.1, 19.8, 14.6, 27.5],
    },
    {
      name: 'Subscription Fee',
      data: [20.6, 20.6, 8.3, 15.2, 18.9, 16.4, 12.8, 16.4],
    },
    {
      name: 'Unit of Count',
      data: [3.1, 3.1, 2.1, 2.8, 3.2, 2.9, 2.4, 3.1],
    },
    {
      name: 'Asset Under Management',
      data: [5.1, 5.1, 3.8, 4.2, 4.8, 4.1, 3.6, 5.1],
    },
  ]

  const categories = ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']

  const revenueRecapData = [
    {
      title: 'Yearly Target',
      value: 'IDR 40.000.000.000',
      change: null,
      isPositive: null,
    },
    {
      title: 'Invoice Issued',
      value: 'IDR 7,116 B',
      change: 44.5,
      isPositive: true,
      subtitle: 'more than last month',
    },
    {
      title: 'Subscription Fee',
      value: 'IDR 20,567 B',
      change: 23.4,
      isPositive: false,
      subtitle: 'less than last month',
    },
    {
      title: 'Unit of Count',
      value: 'IDR 3,116 B',
      change: 13.4,
      isPositive: true,
      subtitle: 'more than last month',
    },
    {
      title: 'Asset Under Management',
      value: 'IDR 5,116 B',
      change: 10.2,
      isPositive: false,
      subtitle: 'less than last month',
    },
  ]

  // Licensee Data
  const licenseeData = [
    { month: 'March', licensee: 155, unlicensee: 5 },
    { month: 'April', licensee: 125, unlicensee: 5 },
    { month: 'May', licensee: 60, unlicensee: 20 },
    { month: 'June', licensee: 105, unlicensee: 5 },
    { month: 'July', licensee: 120, unlicensee: 5 },
    { month: 'August', licensee: 105, unlicensee: 5 },
    { month: 'September', licensee: 60, unlicensee: 25 },
    { month: 'October', licensee: 165, unlicensee: 5 },
  ]

  const licenseeRecapData = [
    {
      title: 'Licensee',
      value: '138',
      change: 44.5,
      isPositive: true,
      subtitle: 'more than last Year',
    },
    {
      title: 'Unlicensee',
      value: '34',
      change: 21.5,
      isPositive: true,
      subtitle: 'more than last month',
    },
  ]

  return (
    <div className='flex flex-col gap-6'>
      {/* Revenue Report Section */}
      <ChartSection
        title='Revenue Report'
        subtitle='(in billion IDR)'
        icon={<Icons.BarChartIcon className='text-brand size-6' />}
        chart={<MultiSeriesBarChart series={revenueData} categories={categories} />}
        recapCard={
          <RecapCard
            title='October Recap'
            subtitle='(in billion IDR)'
            icon={<Icons.BarLineChartIcon className='text-brand size-5' />}
            data={revenueRecapData}
          />
        }
        showInvoiceType={true}
        invoiceType={invoiceType}
        onInvoiceTypeChange={setInvoiceType}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
      />

      {/* Licensee Section */}
      <ChartSection
        title='Licensee'
        icon={<Icons.User className='text-brand size-6' />}
        chart={<LicenseeBarChart data={licenseeData} />}
        recapCard={
          <RecapCard
            title='October Recap'
            icon={<Icons.BarLineChartIcon className='text-brand size-5' />}
            data={licenseeRecapData}
          />
        }
        showInvoiceType={false}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        showFilterTabs={true}
        activeFilterTab={activeFilterTab}
        onFilterTabChange={setActiveFilterTab}
      />
    </div>
  )
}

HomePage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default HomePage
