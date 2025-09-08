import { useRouter } from 'next/router'
import TableCard from '@/components/ui/table/tableCard'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button/button'

// --- Types ---
interface BillingLogData {
  id: number
  invoiceNumber: string
  createdDate: string
  createdTime: string
  dueDate: string
  invoiceFiles: string
  status: string
}

// --- Dummy Data ---
const DUMMY_BILLING_LOG_DATA: BillingLogData[] = [
  {
    id: 1,
    invoiceNumber: 'INV - 0012 - IDX - 81203',
    createdDate: '09 August 2024',
    createdTime: '12 : 40 : 28',
    dueDate: '12 August 2024',
    invoiceFiles: 'INV - 0012 - IDX - 81203.pdf',
    status: 'Done',
  },
  {
    id: 2,
    invoiceNumber: 'INV - 0012 - IDX - 81203',
    createdDate: '09 August 2024',
    createdTime: '12 : 40 : 28',
    dueDate: '12 August 2024',
    invoiceFiles: 'INV - 0012 - IDX - 81203.pdf',
    status: 'Waiting Payment',
  },
]

// --- Component ---
const SubscriptionBillingLogTable = () => {
  const router = useRouter()
  // --- Columns ---
  const billingLogColumns: ColumnDef<BillingLogData>[] = [
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      size: 60,
    },
    {
      accessorKey: 'invoiceNumber',
      header: 'Invoice Number',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 200,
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
      size: 150,
    },
    {
      accessorKey: 'dueDate',
      header: 'Due Date',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 130,
    },
    {
      accessorKey: 'invoiceFiles',
      header: 'Invoice Files',
      cell: ({ row }) => (
        <div className='flex items-center gap-2'>
          <Icons.FileClip className='w-4 h-4 text-brand' />
          <span className='plabs-body-regular-12 text-brand cursor-pointer hover:underline'>
            {row.original.invoiceFiles}
          </span>
        </div>
      ),
      size: 200,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      size: 120,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Button
          onClick={() => router.push(`/portal/product/product-subscription-order/product-purchased/${row.original.id}`)}
          className='p-2 text-greyscale-6 hover:text-greyscale-9'
        >
          <Icons.InfoIcon className='w-4 h-4' />
        </Button>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Subscription Billing Log'
      icon={<Icons.ContractIcon className='text-brand size-6' />}
      columns={billingLogColumns}
      data={{ data: DUMMY_BILLING_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
    />
  )
}

export default SubscriptionBillingLogTable
