import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import ReviewLogDialog from '@/components/ui/dialog/reviewLogDialog'
import { useState } from 'react'

// --- Types ---
interface UnderReviewData {
  id: number
  approval: string
  manualName: string
  notes: string
  status: string
}

// --- Dummy Data ---
const DUMMY_UNDER_REVIEW_DATA: UnderReviewData[] = [
  {
    id: 1,
    approval: 'Lulu Meutia',
    manualName: 'How to Manage Billing Profiles',
    notes: '-',
    status: 'Under Review',
  },
  {
    id: 2,
    approval: 'Lulu Meutia',
    manualName: 'How to Handle Multi-Currency Billing',
    notes: '-',
    status: 'Under Review',
  },
]

// --- Component ---
const ManualBookUnderReviewTable = () => {
  const [isReviewLogDialogOpen, setIsReviewLogDialogOpen] = useState(false)
  const [selectedProductName, setSelectedProductName] = useState('')

  // --- Columns ---
  const underReviewColumns: ColumnDef<UnderReviewData>[] = [
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      size: 60,
    },
    {
      accessorKey: 'approval',
      header: 'PIC Approval',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'manualName',
      header: 'Manual Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 250,
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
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
        <button
          className='p-1 hover:bg-gray-100 rounded'
          onClick={() => {
            setIsReviewLogDialogOpen(true)
            setSelectedProductName(row.original.manualName)
          }}
        >
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </button>
      ),
      size: 80,
    },
  ]

  return (
    <>
      <TableCard
        title='Under Review'
        icon={<Icons.FolderIcon className='text-brand size-6' />}
        columns={underReviewColumns}
        data={{ data: DUMMY_UNDER_REVIEW_DATA }}
        isLoading={false}
        isServerSide={false}
        canExport={true}
        canImport={false}
        canFilter={true}
        canSearch={true}
      />
      <ReviewLogDialog
        isOpen={isReviewLogDialogOpen}
        onClose={() => setIsReviewLogDialogOpen(false)}
        productName={selectedProductName}
      />
    </>
  )
}

export default ManualBookUnderReviewTable
