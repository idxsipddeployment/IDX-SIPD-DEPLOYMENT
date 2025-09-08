import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

interface LicenseeHistoryLogProps {
  title?: string
}

const LicenseeHistoryLog = ({ title = 'History Log' }: LicenseeHistoryLogProps) => {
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
        accessorKey: 'documentName',
        header: 'Document Name',
        cell: (info) => (
          <span className='flex items-center gap-2'>
            <Icons.Paperclip className='w-4 h-4 text-brand' />
            <Cell.Text value={info.getValue() as string} />
          </span>
        ),
        enableSorting: true,
        size: 220,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 80,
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
        size: 120,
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
      canExport={true}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default LicenseeHistoryLog

const DUMMY_LOG_DATA = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  documentName: 'KTP Eliisa.pdf',
  log: 'Update Document',
  user: 'Dimas Adhikoro',
  userLevel: 1,
  date: '09 August 2024',
  time: '12:40:28',
}))
