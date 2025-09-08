import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const ReviewLog = () => {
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
        accessorKey: 'approval',
        header: 'Approval',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'version',
        header: 'Version',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => (
          <span className='bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-medium'>
            {info.getValue() as string}
          </span>
        ),
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: () => <Icons.InfoIcon className='w-4 h-4 text-gray-400' />,
        enableSorting: false,
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Review Log'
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

export default ReviewLog

const DUMMY_LOG_DATA = [
  {
    id: 1,
    approval: 'Lulu Meutia',
    version: 'V.02',
    notes: 'New Licensee',
    status: 'Under Review',
    action: '',
  },
  {
    id: 2,
    approval: 'Lulu Meutia',
    version: 'V.01',
    notes: 'New Licensee',
    status: 'Under Review',
    action: '',
  },
]
