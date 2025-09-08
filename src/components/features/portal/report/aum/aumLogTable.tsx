import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { AUMLog, AUM_LOGS } from '@/CONSTANT/DATA/AUM'

interface AUMLogTableProps {
  data?: AUMLog[]
}

const AUMLogTable = ({ data = AUM_LOGS }: AUMLogTableProps) => {
  const columns = useMemo<ColumnDef<AUMLog, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'users',
        header: 'Users',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <Cell.Text value={record.date} />
              <Cell.Text value={record.time} className='text-xs text-greyscale-6' />
            </div>
          )
        },
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Assets Under Management Log'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
      withPagination={true}
    />
  )
}

export default AUMLogTable
