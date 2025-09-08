import { cn } from '@/lib/utils'
import { Button } from '../button/button'
import { useState } from 'react'
import StatsBarChart from '../chart/statsBarChart'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog/dialog'
import DataTable from '../table/dataTable'
import Cell from '../table/cells'
import { ColumnDef } from '@tanstack/react-table'

interface CardBarChartProps {
  title?: string
  series: { name: string; data: number[] }[]
  categories: string[]
  height?: number
  colors?: string[]
  columnWidth?: string
  className?: string
  withFilter?: boolean
}

const DUMMY_DETAIL_DATA = [
  {
    no: 1,
    companyName: 'Stark Enterprise',
    productName: 'Reksadana Pinnacle Sharia Jii Tracker',
    effectiveDate: '09 August 2024',
  },
  {
    no: 2,
    companyName: 'Bank BCA Tbk',
    productName: 'Reksadana Pinnacle Sharia Jii Tracker',
    effectiveDate: '09 August 2024',
  },
  {
    no: 3,
    companyName: 'PT Pinnacle Presada Investama',
    productName: 'Reksadana Pinnacle Sharia Jii Tracker',
    effectiveDate: '09 August 2024',
  },
  {
    no: 4,
    companyName: 'PT Majoris Investasi Manajemen',
    productName: 'Reksadana Pinnacle Sharia Jii Tracker',
    effectiveDate: '09 August 2024',
  },
]

const detailColumns: ColumnDef<any>[] = [
  {
    accessorKey: 'no',
    header: 'No.',
    cell: ({ row }: { row: any }) => <Cell.Text value={row.original.no} />,
    size: 60,
  },
  {
    accessorKey: 'companyName',
    header: 'Company Name',
    cell: (info: any) => <Cell.Text value={info.getValue()} />,
    size: 200,
  },
  {
    accessorKey: 'productName',
    header: 'Product Name',
    cell: (info: any) => <Cell.Text value={info.getValue()} />,
    size: 250,
  },
  {
    accessorKey: 'effectiveDate',
    header: 'Effective Date',
    cell: (info: any) => <Cell.Text value={info.getValue()} />,
    size: 150,
  },
]

const CardBarChart = ({
  title,
  series,
  categories,
  height = 300,
  colors = ['#667085', '#6D2222'],
  columnWidth = '60%',
  className,
  withFilter = true,
}: CardBarChartProps) => {
  const [activeTab, setActiveTab] = useState<'monthly' | 'yearly'>('monthly')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedBar, setSelectedBar] = useState<number | null>(null)

  const handleBarClick = (barIndex: number, category: string) => {
    setSelectedBar(barIndex)
    setDialogOpen(true)
  }

  return (
    <>
      <div
        className={cn(
          'bg-greyscale-0 border border-greyscale-2 rounded-xl px-6 py-5 flex flex-col justify-between min-h-[396px] w-full max-w-[942px]',
          className,
        )}
      >
        {(title || withFilter) && (
          <div className='flex items-center justify-between mb-4 w-full'>
            {title && <div className='plabs-caption-regular-16 text-greyscale-6'>{title}</div>}
            {withFilter && (
              <div className='flex items-center gap-3'>
                <div className='p-1 bg-greyscale-3 rounded-[8px] flex items-center gap-1 plabs-caption-bold-12'>
                  <button
                    type='button'
                    className={cn('px-3 py-2 rounded-[4px]', activeTab === 'monthly' && 'bg-greyscale-0')}
                    onClick={() => setActiveTab('monthly')}
                  >
                    Monthly
                  </button>
                  <button
                    type='button'
                    className={cn('px-3 py-2 rounded-[4px]', activeTab === 'yearly' && 'bg-greyscale-0')}
                    onClick={() => setActiveTab('yearly')}
                  >
                    Yearly
                  </button>
                </div>
                <div className='flex items-center gap-2'>
                  <Button icon='funnel' className='btn-outline-greyscale btn-sm' iconPosition='left' onClick={() => {}}>
                    Data
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
        <StatsBarChart
          series={series}
          categories={categories}
          height={height}
          colors={colors}
          columnWidth={columnWidth}
          horizontal={false}
          borderRadius={8}
          showLegend={false}
          showTooltip={true}
          showDataLabels={false}
          yAxisMin={0}
          yAxisMax={30}
          yAxisTickAmount={4}
          gridColor='#E5E7EB'
          showGrid={true}
          showXAxisLines={false}
          showYAxisLines={true}
          xAxisLabelsStyle={{ colors: '#6B7280', fontSize: '14px' }}
          yAxisLabelsStyle={{ colors: '#6B7280', fontSize: '14px' }}
          onBarClick={handleBarClick}
        />
      </div>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className='max-w-3xl'>
          <DialogHeader>
            <DialogTitle>ESG Sector Leaders IDX KEHATI User</DialogTitle>
          </DialogHeader>
          <div className='py-2'>
            <DataTable
              dataQuery={{
                data: DUMMY_DETAIL_DATA,
                paginate: { total_data: 4, total_page: 1, current_page: 1, per_page: 10 },
              }}
              columns={detailColumns}
              isLoading={false}
              isServerSide={false}
              withPagination={true}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default CardBarChart
