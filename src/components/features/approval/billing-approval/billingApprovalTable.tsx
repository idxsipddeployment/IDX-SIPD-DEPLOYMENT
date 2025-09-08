import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import DeclineDialog from '@/components/ui/dialog/declineDialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/dialog/alert-dialog'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'

// --- Types ---
interface BillingApprovalData {
  id: number
  licenseeName: string
  product: string
  billingPeriod: string
  amount: string
  billingDue: string
  status: 'Need Approval' | 'Approved' | 'Declined'
  requestDate: string
}

// --- Dummy Data ---
const DUMMY_BILLING_APPROVAL_DATA: BillingApprovalData[] = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'IDX TCH Total View',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 2,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'February UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'AUM January - March 2025',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise Pte Ltd',
    product: 'IDX Equity EoD',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 5,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'IDX TCH Total View',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 6,
    licenseeName: 'Stark Enterprise Pte Ltd',
    product: 'IDX Equity EoD',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 7,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'IDX TCH Total View',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 8,
    licenseeName: 'Stark Enterprise Pte Ltd',
    product: 'IDX Equity EoD',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 9,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'IDX TCH Total View',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 10,
    licenseeName: 'Stark Enterprise Pte Ltd',
    product: 'IDX Equity EoD',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 11,
    licenseeName: 'PT Bank Central Asia TBK',
    product: 'IDX TCH Total View',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: 12,
    licenseeName: 'Stark Enterprise Pte Ltd',
    product: 'IDX Equity EoD',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    billingDue: '09 August 2024',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
]

// --- Component ---
const BillingApprovalTable = () => {
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const handleApprove = () => {
    // langsung approve, jangan setOpenApprove(false)
    // handle approve logic here
  }
  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
  }

  // --- Columns ---
  const columns: ColumnDef<BillingApprovalData>[] = [
    {
      id: 'select',
      header: ({ table }: { table: any }) => {
        tableRef.current = table
        return (
          <Cell.Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: onAllRowsSelectionChange(table),
            }}
          />
        )
      },
      cell: ({ row }: any) => (
        <div className='px-1'>
          <Cell.Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: onRowSelectionChange(row),
            }}
          />
        </div>
      ),
      size: 50,
    },
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
      size: 60,
    },
    {
      accessorKey: 'licenseeName',
      header: 'Licensee Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 200,
    },
    {
      accessorKey: 'product',
      header: 'Product',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'billingPeriod',
      header: 'Billing Period',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 160,
    },
    {
      accessorKey: 'billingDue',
      header: 'Billing Due',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'requestDate',
      header: 'Request Date',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/approval/billing-approval/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='All Invoice'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_BILLING_APPROVAL_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      actionButtons={
        selectedRows.length > 0 && (
          <div className='flex gap-3'>
            <Button className='btn-outline-red btn-sm' iconPosition='left' onClick={() => setOpenDecline(true)}>
              Decline
            </Button>
            <Button className='btn-green btn-sm' iconPosition='left' onClick={() => setOpenApprove(true)}>
              Approve
            </Button>
            <DeclineDialog
              isOpen={openDecline}
              onClose={() => setOpenDecline(false)}
              onDecline={handleDecline}
              title='Declined Product'
              description='Are you sure you want to declined this product? This action cannot be undone.'
            />
            <ApproveAlertDialog
              open={openApprove}
              onOpenChange={setOpenApprove}
              onApprove={handleApprove}
              confirmTitle='Approve Product'
              confirmDesc='Are you sure you want to approve this product?'
              approveText='Approve'
              cancelText='Cancel'
              successTitle='Success - Approved'
              successDesc='Data has been approved successfully'
            />
          </div>
        )
      }
    />
  )
}

export default BillingApprovalTable
