import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_INCOME_CLASSIFICATION_UNDER_REVIEW_DATA } from '@/CONSTANT/DATA/PRODUCT_CONTROL'
import { UnderReview } from '@/schemas/product/product-control'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const IncomeClassificationUnderReviewTable = () => {
  const columns = useMemo<ColumnDef<UnderReview>[]>(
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
        size: 150,
      },
      {
        accessorKey: 'version',
        header: 'Version',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'usagePurposeName',
        header: 'Income Classification Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <button className='p-1 hover:bg-gray-100 rounded'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </button>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Under Review'
      searchPlaceholder='Search Under Review'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_INCOME_CLASSIFICATION_UNDER_REVIEW_DATA }}
      isLoading={false}
      isServerSide={false}
      canImport={false}
    />
  )
}

export default IncomeClassificationUnderReviewTable
