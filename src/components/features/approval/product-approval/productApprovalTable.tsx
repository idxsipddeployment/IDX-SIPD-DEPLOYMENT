import { useState } from 'react'
import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useRef } from 'react'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

// --- Types ---
interface ProductApprovalData {
  id: number
  productName: string
  productClassification: string
  creator: string
  dateCreated: string
  status: 'Need Approval' | 'Approved' | 'Declined'
}

// --- Dummy Data ---
const DUMMY_PRODUCT_APPROVAL_DATA: ProductApprovalData[] = [
  {
    id: 1,
    productName: 'IDX TCH Total View',
    productClassification: 'IDX Market Data',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 2,
    productName: 'IDX Non Display Usage - Category 4. Deriv...',
    productClassification: 'IDX Market Data - Custom Product',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 3,
    productName: 'Si Kehati',
    productClassification: 'IDX Index Licensee',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 4,
    productName: 'IDX Market Data On Demand Tick Status, S...',
    productClassification: 'IDX One Time Purchase Data',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 5,
    productName: 'IDX TCH Total View',
    productClassification: 'IDX Market Data',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 6,
    productName: 'IDX Non Display Usage - Category 4. Deriv...',
    productClassification: 'IDX Market Data - Custom Product',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 7,
    productName: 'Si Kehati',
    productClassification: 'IDX Index Licensee',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 8,
    productName: 'IDX Market Data On Demand Tick Status, S...',
    productClassification: 'IDX One Time Purchase Data',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 9,
    productName: 'IDX TCH Total View',
    productClassification: 'IDX Market Data',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 10,
    productName: 'IDX Non Display Usage - Category 4. Deriv...',
    productClassification: 'IDX Market Data - Custom Product',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 11,
    productName: 'Si Kehati',
    productClassification: 'IDX Index Licensee',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
  {
    id: 12,
    productName: 'IDX Market Data On Demand Tick Status, S...',
    productClassification: 'IDX One Time Purchase Data',
    creator: 'Dimas Adhikari',
    dateCreated: '09 August 2024',
    status: 'Need Approval',
  },
]

// --- Component ---
const ProductApprovalTable = () => {
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const handleApprove = () => {
    // handle approve logic here
  }

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
  }

  // --- Columns ---
  const columns: ColumnDef<ProductApprovalData>[] = [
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
      accessorKey: 'productName',
      header: 'Product Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 220,
    },
    {
      accessorKey: 'productClassification',
      header: 'Product Classification',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 220,
    },
    {
      accessorKey: 'creator',
      header: 'Creator',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 160,
    },
    {
      accessorKey: 'dateCreated',
      header: 'Date Created',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 160,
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
        <Link href={`/approval/product-approval/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Product Approval Data'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_PRODUCT_APPROVAL_DATA }}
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

            <ApproveAlertDialog
              open={openApprove}
              onOpenChange={setOpenApprove}
              onApprove={handleApprove}
              confirmTitle='Approve Product'
              confirmDesc='Are you sure you want to approve selected products?'
              successTitle='Success - Approved'
              successDesc='Products have been approved successfully'
            />

            <DeclineDialog
              isOpen={openDecline}
              onClose={() => setOpenDecline(false)}
              onDecline={handleDecline}
              title='Decline Product'
              description='Are you sure you want to decline selected products? This action cannot be undone.'
            />
          </div>
        )
      }
    />
  )
}

export default ProductApprovalTable
