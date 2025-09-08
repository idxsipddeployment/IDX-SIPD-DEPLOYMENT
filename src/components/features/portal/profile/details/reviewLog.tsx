import { useMemo } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { REVIEW_LOG_RECORDS } from '@/CONSTANT/DATA/PROFILE'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

export const ReviewLog = () => {
  const reviewLogColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'approval',
        header: 'Approval',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'version',
        header: 'Version',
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
      title=''
      columns={reviewLogColumns}
      data={{ data: REVIEW_LOG_RECORDS }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Product Data'
      withPagination={true}
      infoComponent={
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Review Log</div>
          </div>
        </div>
      }
    />
  )
}
