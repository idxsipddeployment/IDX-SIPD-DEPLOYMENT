import { Button } from '@/components/ui/button/button'
import Export from '@/components/ui/button/export'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_MATCHED_INVOICES } from '@/CONSTANT/DATA/INVOICES'
import { MatchedInvoiceType } from '@/schemas/billing/invoices'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

interface MatchedInvoiceTableProps {
  onApproveInvoice?: (selectedIds: number[]) => void
  showWithData?: boolean
}

const MatchedInvoiceTable = ({ onApproveInvoice, showWithData = true }: MatchedInvoiceTableProps) => {
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>([])
  const [currentData, setCurrentData] = useState<MatchedInvoiceType[]>(showWithData ? DUMMY_MATCHED_INVOICES : [])
  const [selectedPeriod, setSelectedPeriod] = useState('April 2025')
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  // Check if all invoices are sent (empty state)
  const isAllSent = currentData.length === 0

  const columns = useMemo<ColumnDef<MatchedInvoiceType>[]>(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type='checkbox'
            checked={table.getIsAllPageRowsSelected()}
            onChange={(e) => {
              table.toggleAllPageRowsSelected(e.target.checked)
              if (e.target.checked) {
                setSelectedRowIds(currentData.map((item) => item.id))
              } else {
                setSelectedRowIds([])
              }
            }}
            className='w-4 h-4 text-brand bg-gray-100 border-gray-300 rounded focus:ring-brand focus:ring-2'
          />
        ),
        cell: ({ row }) => (
          <input
            type='checkbox'
            checked={selectedRowIds.includes(row.original.id)}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedRowIds((prev) => [...prev, row.original.id])
              } else {
                setSelectedRowIds((prev) => prev.filter((id) => id !== row.original.id))
              }
            }}
            className='w-4 h-4 text-brand bg-gray-100 border-gray-300 rounded focus:ring-brand focus:ring-2'
          />
        ),
        enableSorting: false,
        size: 50,
      },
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
        accessorKey: 'matchStatus',
        header: 'Match Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'invoiceStatus',
        header: 'Invoice Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'invoiceSent',
        header: 'Invoice Sent',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.createdDate} />
            <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
          </div>
        ),
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/billing/invoice-data/${row.original.id}?status=matched`} className='w-min'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [selectedRowIds, currentData],
  )

  const handleApprove = () => {
    if (onApproveInvoice && selectedRowIds.length > 0) {
      onApproveInvoice(selectedRowIds)
      setSelectedRowIds([]) // Clear selection after approving
      // Move approved items and remove from matched list
      setCurrentData((prev) => prev.filter((item) => !selectedRowIds.includes(item.id)))
    }
  }

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
  }

  const handleToApprove = () => {
    setOpenApprove(true)
  }

  // Empty state component
  const EmptyState = () => (
    <div className='flex flex-col items-center justify-center py-12'>
      <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4'>
        <Icons.Check className='w-8 h-8 text-green-600' />
      </div>
      <p className='text-gray-600 text-center'>All Invoices are Sent to Finance</p>
    </div>
  )

  if (isAllSent) {
    return (
      <div className='bg-white rounded-lg border border-gray-200 p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Icons.BillingIcon className='w-6 h-6 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Matched Invoice</div>
        </div>
        <EmptyState />
      </div>
    )
  }

  return (
    <TableCard
      title='Matched Invoice'
      searchPlaceholder='Search Invoice'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: currentData }}
      isLoading={false}
      isServerSide={false}
      canImport={false}
      canExport={false}
      actionButtons={
        <div className='flex items-center gap-2'>
          <Export />
          <Button className='btn-brand btn-sm px-8' disabled={selectedRowIds.length === 0} onClick={handleToApprove}>
            Approve Invoice
          </Button>

          <ApproveAlertDialog
            open={openApprove}
            onOpenChange={setOpenApprove}
            onApprove={handleApprove}
            confirmTitle='Approve Invoice'
            confirmDesc='Are you sure you want to approve selected invoices?'
            successTitle='Success - Approved'
            successDesc='Invoices have been approved successfully'
          />

          <DeclineDialog
            isOpen={openDecline}
            onClose={() => setOpenDecline(false)}
            onDecline={handleDecline}
            title='Decline Invoice'
            description='Are you sure you want to decline selected invoices? This action cannot be undone.'
          />
        </div>
      }
      bottomButtons={
        <Button className='btn-brand btn-lg px-8' disabled={selectedRowIds.length === 0} onClick={handleToApprove}>
          Approve Invoice
        </Button>
      }
      isAccordion={true}
      accordionWithCardBorder={true}
    />
  )
}

export default MatchedInvoiceTable
