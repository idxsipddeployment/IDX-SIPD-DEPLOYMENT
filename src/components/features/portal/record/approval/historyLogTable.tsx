import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { HistoryLog, HISTORY_LOGS } from '@/CONSTANT/DATA/APPROVAL'

interface HistoryLogTableProps {
  data?: HistoryLog[]
}

const HistoryLogTable = ({ data = HISTORY_LOGS }: HistoryLogTableProps) => {
  const columns = useMemo<ColumnDef<HistoryLog>[]>(
    () => [
      {
        accessorKey: 'index',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'approvalType',
        header: 'Approval Type',
        cell: ({ getValue }) => <Cell.Text value={getValue() as string} />,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ getValue }) => <Cell.Text value={getValue() as string} />,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: ({ getValue }) => <Cell.Text value={getValue() as string} />,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <span className='plabs-body-regular-14 text-greyscale-9'>{record.date}</span>
              <span className='plabs-body-regular-12 text-greyscale-6'>{record.time}</span>
            </div>
          )
        },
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
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
    />
  )
}

export default HistoryLogTable
