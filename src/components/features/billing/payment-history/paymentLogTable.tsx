import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_PAYMENT_LOG_DATA } from '@/CONSTANT/DATA/PAYMENT_HISTORY'
import { PaymentLogType } from '@/schemas/billing/payment-history'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

interface PaymentLogTableProps {
  showWithData?: boolean
}

const PaymentLogTable = ({ showWithData = true }: PaymentLogTableProps) => {
  const currentData = showWithData ? DUMMY_PAYMENT_LOG_DATA : []

  const columns = useMemo<ColumnDef<PaymentLogType>[]>(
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
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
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
        size: 100,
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
        size: 150,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Payment Log'
      searchPlaceholder='Search Product Data'
      icon={<Icons.BillingIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: currentData }}
      isLoading={false}
      isServerSide={false}
      canImport={false}
    />
  )
}

export default PaymentLogTable
