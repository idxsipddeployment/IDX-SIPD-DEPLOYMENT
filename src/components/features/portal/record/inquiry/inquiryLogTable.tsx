import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { ContactLog, CONTACT_LOGS } from '@/CONSTANT/DATA/INQUIRY'

interface InquiryLogTableProps {
  data?: ContactLog[]
}

const InquiryLogTable = ({ data = CONTACT_LOGS }: InquiryLogTableProps) => {
  const columns = useMemo<ColumnDef<ContactLog, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      },
      {
        accessorKey: 'user',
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
      title='Inquiry Log'
      icon={<Icons.InfoIcon className='w-5 h-5 text-brand' />}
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

export default InquiryLogTable
