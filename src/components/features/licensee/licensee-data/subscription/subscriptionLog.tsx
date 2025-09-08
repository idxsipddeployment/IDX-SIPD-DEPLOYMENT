import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const SubscriptionLogTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'users',
        header: 'Users',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 220,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Subscription Log'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_PURCHASE_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
    />
  )
}

export default SubscriptionLogTable

const DUMMY_PURCHASE_DATA = [
  {
    id: 1,
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: '-',
    date: '09 August 2024\n12:40:28',
  },
  {
    id: 2,
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: '1',
    date: '09 August 2024\n12:40:28',
  },
  {
    id: 3,
    users: 'Henry Karli',
    log: 'Download Billing',
    userLevel: '-',
    date: '09 August 2024\n12:40:28',
  },
  {
    id: 4,
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: '1',
    date: '09 August 2024\n12:40:28',
  },
]
