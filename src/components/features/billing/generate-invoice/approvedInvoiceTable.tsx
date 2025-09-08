import { Button } from '@/components/ui/button/button'
import Export from '@/components/ui/button/export'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_APPROVED_INVOICE_DATA } from '@/CONSTANT/DATA/BILLING'
import { ApprovedInvoiceType } from '@/schemas/billing/billing'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

interface ApprovedInvoiceTableProps {
  onSendToFinance?: () => void
}

const ApprovedInvoiceTable = ({ onSendToFinance }: ApprovedInvoiceTableProps) => {
  const columns = useMemo<ColumnDef<ApprovedInvoiceType>[]>(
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
        accessorKey: 'product',
        header: 'Product',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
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
        accessorKey: 'billingDue',
        header: 'Billing Due',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'approvedDate',
        header: 'Approved',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.approvedDate} />
            <Cell.Text value={row.original.approvedTime} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 150,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/billing/generate-invoice/${row.original.id}`} className='w-min'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Approved Invoice'
      searchPlaceholder='Search Invoice'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_APPROVED_INVOICE_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      actionButtons={
        <div className='flex items-center gap-2'>
          <Export />
          <Button className='btn-brand btn-sm px-8' onClick={onSendToFinance}>
            Send to Finance Division
          </Button>
        </div>
      }
      bottomButtons={
        <Button className='btn-brand btn-lg px-8' onClick={onSendToFinance}>
          Send to Finance Division
        </Button>
      }
      isAccordion={true}
      accordionWithCardBorder={true}
    />
  )
}

export default ApprovedInvoiceTable
