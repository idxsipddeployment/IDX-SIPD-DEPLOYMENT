import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'

interface TerminationLogData {
  id: string
  users: string
  log: string
  userLevel: string
  date: string
}

interface TerminationLogTableProps {
  data?: TerminationLogData[]
}

const DUMMY_DATA: TerminationLogData[] = [
  {
    id: '1',
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: '-',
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
    userLevel: '-',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '4',
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '5',
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: '-',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '6',
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '7',
    users: 'Henry Karli',
    log: 'Download Billing',
    userLevel: '-',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '8',
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '9',
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: '-',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '10',
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '11',
    users: 'Henry Karli',
    log: 'Download Billing',
    userLevel: '-',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '12',
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
]

const TerminationLogTable = ({ data = DUMMY_DATA }: TerminationLogTableProps) => {
  const columns = useMemo<ColumnDef<TerminationLogData, any>[]>(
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
        cell: ({ row }) => <Cell.Text value={row.original.users} />,
        size: 150,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ row }) => <Cell.Text value={row.original.log} />,
        size: 200,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: ({ row }) => <Cell.Text value={row.original.userLevel} />,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => <Cell.Text value={row.original.date} />,
        size: 180,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Licensee Log'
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

export default TerminationLogTable
