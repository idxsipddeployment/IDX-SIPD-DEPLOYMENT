import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const SubscriptionBillingLogTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'invoiceNumber',
        header: 'Invoice Number',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'dueDate',
        header: 'Due Date',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        accessorKey: 'invoiceFile',
        header: 'Invoice Files',
        cell: (info) => (
          <a href={`#`} className='text-brand flex items-center gap-1'>
            <Icons.Paperclip className='inline-block size-4' />
            {info.getValue() as string}
          </a>
        ),
        enableSorting: false,
        size: 220,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) =>
          info.getValue() === 'Done' ? (
            <span className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs'>Done</span>
          ) : (
            <span className='bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs'>Waiting Payment</span>
          ),
        enableSorting: true,
        size: 120,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <div>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </div>
        ),
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Subscription Billing Log'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_BILLING_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
    />
  )
}

export default SubscriptionBillingLogTable

const DUMMY_BILLING_DATA = [
  {
    id: 1,
    invoiceNumber: 'INV - 0012 - IDX - 81203',
    createdDate: '09 August 2024\n12:40:28',
    dueDate: '12 August 2024',
    invoiceFile: 'INV - 0012 - IDX - 81203.pdf',
    status: 'Done',
  },
  {
    id: 2,
    invoiceNumber: 'INV - 0012 - IDX - 81203',
    createdDate: '09 August 2024\n12:40:28',
    dueDate: '12 August 2024',
    invoiceFile: 'INV - 0012 - IDX - 81203.pdf',
    status: 'Waiting Payment',
  },
]
