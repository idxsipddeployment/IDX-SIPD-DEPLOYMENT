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
interface LandingPageContentData {
  id: number
  contentType: string
  contentDetail: string
  createdDate: string
  status: 'Under Review' | 'Approved' | 'Declined'
}

// --- Dummy Data ---
const DUMMY_LANDING_PAGE_CONTENT_DATA: LandingPageContentData[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  contentType: 'Homepage',
  contentDetail: 'Hero Slider',
  createdDate: '09 August 2024 12:40:28',
  status: 'Under Review',
}))

// --- Component ---
const LandingPageContentTable = () => {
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
  const columns: ColumnDef<LandingPageContentData>[] = [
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
      accessorKey: 'contentType',
      header: 'Content Type',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'contentDetail',
      header: 'Content Detail',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'createdDate',
      header: 'Created Date',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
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
        <Link href={`/approval/landing-page-content/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Landing Page Content'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_LANDING_PAGE_CONTENT_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      canFilter={true}
      canSearch={true}
      sideButtons={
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
              confirmTitle='Approve Content'
              confirmDesc='Are you sure you want to approve selected content?'
              successTitle='Success - Approved'
              successDesc='Content has been approved successfully'
            />

            <DeclineDialog
              isOpen={openDecline}
              onClose={() => setOpenDecline(false)}
              onDecline={handleDecline}
              title='Decline Content'
              description='Are you sure you want to decline selected content? This action cannot be undone.'
            />
          </div>
        )
      }
    />
  )
}

export default LandingPageContentTable
