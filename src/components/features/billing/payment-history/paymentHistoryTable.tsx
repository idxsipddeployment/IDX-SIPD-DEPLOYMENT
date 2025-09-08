import { Button } from '@/components/ui/button/button'
import Export from '@/components/ui/button/export'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_PAYMENT_HISTORY_DATA } from '@/CONSTANT/DATA/PAYMENT_HISTORY'
import { PaymentHistoryType } from '@/schemas/billing/payment-history'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo, useState } from 'react'

interface PaymentHistoryTableProps {
  showWithData?: boolean
}

const PaymentHistoryTable = ({ showWithData = true }: PaymentHistoryTableProps) => {
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>([])
  const [currentData, setCurrentData] = useState<PaymentHistoryType[]>(showWithData ? DUMMY_PAYMENT_HISTORY_DATA : [])

  const columns = useMemo<ColumnDef<PaymentHistoryType>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'billingPeriod',
        header: 'Billing Period',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.createdDate} />
            <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'billingDue',
        header: 'Billing Due',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'paymentStatus',
        header: 'Payment Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/billing/payment-history/${row.original.id}`} className='w-min'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [selectedRowIds, currentData],
  )

  return (
    <TableCard
      title='Payment History'
      searchPlaceholder='Search Invoice'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: currentData }}
      isLoading={false}
      isServerSide={false}
      canImport={false}
    />
  )
}

export default PaymentHistoryTable
