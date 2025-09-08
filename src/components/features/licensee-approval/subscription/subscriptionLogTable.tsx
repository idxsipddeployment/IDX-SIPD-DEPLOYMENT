import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'

interface SubscriptionLogData {
  id: string
  users: string
  log: string
  userLevel: string
  date: string
}

const DUMMY_LOG_DATA: SubscriptionLogData[] = [
  {
    id: '1',
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: '',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '3',
    users: 'Henry Karli',
    log: 'Download Billing',
    userLevel: '',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '4',
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
]

interface SubscriptionLogTableProps {
  data?: SubscriptionLogData[]
}

const SubscriptionLogTable = ({ data = DUMMY_LOG_DATA }: SubscriptionLogTableProps) => {
  const columns = useMemo<ColumnDef<SubscriptionLogData, any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'users',
        header: 'Users',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 150,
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
        cell: ({ getValue }) => <Cell.Text value={getValue() || '-'} />,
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
      title='Subscription Log'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default SubscriptionLogTable
