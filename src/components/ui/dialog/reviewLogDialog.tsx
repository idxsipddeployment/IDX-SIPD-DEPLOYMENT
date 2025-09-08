import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog/dialog'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import DataTable from '@/components/ui/table/dataTable'
import Cell from '@/components/ui/table/cells'

interface ReviewLogItem {
  no: number
  approvalName: string
  notes: string
  status: string
}

interface ReviewLogDialogProps {
  isOpen: boolean
  onClose: () => void
  productName?: string
}

const DUMMY_REVIEW_LOG_DATA: ReviewLogItem[] = [
  {
    no: 1,
    approvalName: 'Dimas',
    notes: 'Discount Update',
    status: 'Done',
  },
  {
    no: 2,
    approvalName: 'Lulu Meutia',
    notes: '-',
    status: 'Under Review',
  },
  {
    no: 3,
    approvalName: 'Budi',
    notes: '-',
    status: 'Under Review',
  },
]

const ReviewLogDialog = ({ isOpen, onClose, productName }: ReviewLogDialogProps) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(12)

  const columns: ColumnDef<ReviewLogItem>[] = [
    {
      accessorKey: 'no',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.original.no} />,
      enableSorting: false,
      size: 80,
    },
    {
      accessorKey: 'approvalName',
      header: 'Approval Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      enableSorting: false,
      size: 200,
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      enableSorting: false,
      size: 200,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      enableSorting: false,
      size: 150,
    },
  ]

  const tableData = {
    data: DUMMY_REVIEW_LOG_DATA,
    paginate: {
      total_data: DUMMY_REVIEW_LOG_DATA.length,
      total_page: Math.ceil(DUMMY_REVIEW_LOG_DATA.length / itemsPerPage),
      current_page: currentPage,
      per_page: itemsPerPage,
    },
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='max-w-4xl max-h-[80vh] overflow-hidden flex flex-col'>
        <DialogHeader className='flex flex-row items-center justify-between space-y-0 pb-4'>
          <DialogTitle className='plabs-title-semibold-18 text-greyscale-10'>Review Log Details</DialogTitle>
          <Button onClick={onClose} className='h-8 w-8 p-0 hover:bg-greyscale-1'>
            <Icons.X className='h-4 w-4' />
          </Button>
        </DialogHeader>

        <div className='flex-1 overflow-auto'>
          {/* Table */}
          <DataTable
            dataQuery={tableData}
            columns={columns}
            isLoading={false}
            isServerSide={false}
            withPagination={true}
          />
        </div>

        {/* Close button */}
        <div className='flex justify-center pt-4'>
          <Button onClick={onClose} className='btn-outline-greyscale px-8'>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ReviewLogDialog
