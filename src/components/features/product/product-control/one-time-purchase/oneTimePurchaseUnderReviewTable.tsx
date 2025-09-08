import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const DUMMY_DATA = [
  { id: 1, approval: 'Lulu Meutia', version: 'V.02', notes: 'Edit Price per Cell', status: 'Under Review' },
  { id: 2, approval: 'Lulu Meutia', version: 'V.01', notes: 'Edit Price per Cell', status: 'Under Review' },
]

const OneTimePurchaseUnderReviewTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'approval',
        header: 'Approval',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'version',
        header: 'Version',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
      },
      {
        id: 'action',
        header: 'Action',
        cell: () => (
          <button className='p-1 hover:bg-gray-100 rounded'>
            <Icons.Info className='text-gray-500 size-5' />
          </button>
        ),
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Under Review'
      searchPlaceholder='Search Price per Cell'
      icon={<Icons.File className='text-brand size-5' />}
      columns={columns}
      data={{ data: DUMMY_DATA }}
      isLoading={false}
      isServerSide={false}
    />
  )
}

export default OneTimePurchaseUnderReviewTable
