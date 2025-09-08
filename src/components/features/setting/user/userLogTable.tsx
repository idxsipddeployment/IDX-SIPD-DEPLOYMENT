import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Icons } from '@/components/ui/icons'

const DUMMY_LOGS = [
  {
    id: 1,
    user: 'Dimas Adhikhoro',
    log: 'Change Status to Active',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
]

const UserLogTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'user',
        header: 'Users',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 220,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.date} />
            <Cell.Text value={row.original.time} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 160,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Log'
      columns={columns}
      data={{ data: DUMMY_LOGS }}
      isLoading={false}
      isServerSide={false}
      canSearch={false}
      canImport={false}
      canExport={false}
      icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
    />
  )
}

export default UserLogTable
