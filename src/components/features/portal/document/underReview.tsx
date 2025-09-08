import { useMemo } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { UNDER_REVIEW_RECORDS } from '@/CONSTANT/DATA/DOCUMENT'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

export const UnderReview = () => {
  const underReviewColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'documentName',
        header: 'Document Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button onClick={() => {}} className='p-2 text-greyscale-6 hover:text-greyscale-9'>
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Under Review'
      icon={<Icons.FolderIcon className='w-5 h-5 text-brand' />}
      columns={underReviewColumns}
      data={{ data: UNDER_REVIEW_RECORDS }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={true}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Product Data'
      withPagination={true}
    />
  )
}
