import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'

interface SubscriptionHistoryLogData {
  id: string
  licenseeName: string
  productName: string
  log: string
  userLevel: string
  date: string
}

const DUMMY_LOG_DATA: SubscriptionHistoryLogData[] = [
  {
    id: '1',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    log: 'New Subscription',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Derivative EoD',
    log: 'New One Time Purchase',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '3',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    log: 'Update Subscription',
    userLevel: '2',
    date: '09 August 2024 12:35:15',
  },
  {
    id: '4',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Derivative EoD',
    log: 'Cancel Subscription',
    userLevel: '1',
    date: '09 August 2024 12:30:00',
  },
  {
    id: '5',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    log: 'Approve Subscription',
    userLevel: '3',
    date: '09 August 2024 12:25:45',
  },
]

interface SubscriptionHistoryLogTableProps {
  data?: SubscriptionHistoryLogData[]
}

const SubscriptionHistoryLogTable = ({ data = DUMMY_LOG_DATA }: SubscriptionHistoryLogTableProps) => {
  const columns = useMemo<ColumnDef<SubscriptionHistoryLogData, any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 200,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 250,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 200,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 180,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='History Log'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Product Data'
    />
  )
}

export default SubscriptionHistoryLogTable
