import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { InquiryHistoryLog, INQUIRY_HISTORY_LOGS } from '@/CONSTANT/DATA/INQUIRY'

interface InquiryHistoryLogTableProps {
  data?: InquiryHistoryLog[]
}

const InquiryHistoryLogTable = ({ data = INQUIRY_HISTORY_LOGS }: InquiryHistoryLogTableProps) => {
  const columns = useMemo<ColumnDef<InquiryHistoryLog, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      },
      {
        accessorKey: 'inquiryType',
        header: 'Inquiry Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.date} />
            <Cell.Text value={row.original.time} className='text-xs text-greyscale-6' />
          </div>
        ),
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

export default InquiryHistoryLogTable
