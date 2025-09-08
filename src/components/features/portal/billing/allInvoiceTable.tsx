import { useMemo } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { PortalBillingRecord, PORTAL_BILLING_RECORDS } from '@/CONSTANT/DATA/PORTAL_BILLING'

interface AllInvoiceTableProps {
  data?: PortalBillingRecord[]
}

const AllInvoiceTable = ({ data = PORTAL_BILLING_RECORDS }: AllInvoiceTableProps) => {
  const router = useRouter()

  const columns = useMemo<ColumnDef<PortalBillingRecord, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ getValue }) => <Cell.Text value={`${getValue()}.`} />,
      },
      {
        accessorKey: 'billingPeriod',
        header: 'Billing Period',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'billingDue',
        header: 'Billing Due',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'paymentStatus',
        header: 'Payment Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/billing/invoice-data/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  return (
    <TableCard
      title='All Invoice'
      icon={<Icons.FolderIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={true}
      searchPlaceholder='Search Invoice'
    />
  )
}

export default AllInvoiceTable
