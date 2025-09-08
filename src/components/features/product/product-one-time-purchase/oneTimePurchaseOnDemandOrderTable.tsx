import TableCard from '@/components/ui/table/tableCard'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'

interface OneTimePurchaseOnDemandOrder {
  id: number
  licenseeName: string
  productName: string
  period: string
  createdDate: string
  createdTime: string
  status: string
}

const columns: ColumnDef<OneTimePurchaseOnDemandOrder>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
    size: 60,
  },
  {
    accessorKey: 'licenseeName',
    header: 'License Name',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 200,
  },
  {
    accessorKey: 'productName',
    header: 'Product Name',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 250,
  },
  {
    accessorKey: 'period',
    header: 'Period',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 120,
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => (
      <div className='flex flex-col'>
        <Cell.Text value={row.original.createdDate} />
        <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
      </div>
    ),
    size: 150,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => <Cell.Status value={info.getValue() as string} />,
    size: 120,
  },
  {
    id: 'action',
    header: 'Action',
    cell: ({ row }) => (
      <button className='p-1 hover:bg-gray-100 rounded'>
        <Icons.InfoIcon className='text-gray-500 size-5' />
        <span className='sr-only'>View Details</span>
      </button>
    ),
    size: 80,
  },
]

const DUMMY_DATA: OneTimePurchaseOnDemandOrder[] = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'On Demand Trading Status',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Paid',
  },
  {
    id: 2,
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Waiting Payment',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'On Demand Trading Status',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Waiting Payment',
  },
  {
    id: 5,
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'On Demand Trading Status',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 6,
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
  {
    id: 7,
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'On Demand Trading Status',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 8,
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
  {
    id: 9,
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'On Demand Trading Status',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 10,
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
  {
    id: 11,
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'On Demand Trading Status',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 12,
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
]

const OneTimePurchaseOnDemandOrderTable = () => {
  return (
    <TableCard
      title='Product One Time Purchase On Demand Order'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
    />
  )
}

export default OneTimePurchaseOnDemandOrderTable
