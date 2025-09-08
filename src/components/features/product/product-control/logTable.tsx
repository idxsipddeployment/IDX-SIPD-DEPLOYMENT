import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

interface LogTableProps {
  title: string
}

const LogTable = ({ title }: LogTableProps) => {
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
        accessorKey: 'name',
        header: 'Users',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 300,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 300,
      },
      {
        accessorKey: 'level',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 80,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.createdDate} />
            <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title={title}
      icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default LogTable

const DUMMY_LOG_DATA = [
  {
    id: 1,
    name: 'Dimas Adhikoro',
    log: 'Add New Data',
    level: 1,
    createdDate: '09 August 2024',
    createdTime: '12:00:00',
  },
  {
    id: 2,
    name: 'Dimas Adhikoro',
    log: 'Edit Data',
    level: 1,
    createdDate: '09 August 2024',
    createdTime: '12:00:00',
  },
  {
    id: 3,
    name: 'Dimas Adhikoro',
    log: 'Delete Data',
    level: 1,
    createdDate: '09 August 2024',
    createdTime: '12:00:00',
  },
  {
    id: 4,
    name: 'Dimas Adhikoro',
    log: 'View Data',
    level: 1,
    createdDate: '09 August 2024',
    createdTime: '12:00:00',
  },
]
