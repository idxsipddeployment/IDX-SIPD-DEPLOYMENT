import { useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import DeclineDialog from '@/components/ui/dialog/declineDialog'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import Link from 'next/link'

interface ApprovalRecordData {
  id: string
  ticketNumber: string
  companyName: string
  approvalType: string
  period: string
  dataSource: string
  picIdx: string
  status: string
  submitDate: string
}

const DUMMY_DATA: ApprovalRecordData[] = [
  {
    id: '1',
    ticketNumber: '#00125',
    companyName: 'PT Bank Central Asia TBK',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '2',
    ticketNumber: '#00126',
    companyName: 'Stark Enterprise Pte Ltd',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '3',
    ticketNumber: '#00127',
    companyName: 'PT Bank Central Asia TBK',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '4',
    ticketNumber: '#00128',
    companyName: 'Stark Enterprise Pte Ltd',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '5',
    ticketNumber: '#00129',
    companyName: 'PT Bank Central Asia TBK',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '6',
    ticketNumber: '#00130',
    companyName: 'Stark Enterprise Pte Ltd',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '7',
    ticketNumber: '#00131',
    companyName: 'PT Bank Central Asia TBK',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '8',
    ticketNumber: '#00132',
    companyName: 'Stark Enterprise Pte Ltd',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '9',
    ticketNumber: '#00133',
    companyName: 'PT Bank Central Asia TBK',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '10',
    ticketNumber: '#00134',
    companyName: 'Stark Enterprise Pte Ltd',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '11',
    ticketNumber: '#00135',
    companyName: 'PT Bank Central Asia TBK',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '12',
    ticketNumber: '#00136',
    companyName: 'Stark Enterprise Pte Ltd',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
]

interface ApprovalRecordTableProps {
  data?: ApprovalRecordData[]
}

const ApprovalRecordTable = ({ data = DUMMY_DATA }: ApprovalRecordTableProps) => {
  const router = useRouter()
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const handleApprove = () => {
    // handle approve logic here
    console.log('Approved selected:', selectedRows)
  }

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
    console.log('Declined selected:', selectedRows, 'with notes:', data.notes)
  }

  const columns = useMemo<ColumnDef<ApprovalRecordData, any>[]>(
    () => [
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
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'ticketNumber',
        header: 'Ticket Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 120,
      },
      {
        accessorKey: 'companyName',
        header: 'Company Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 200,
      },
      {
        accessorKey: 'approvalType',
        header: 'Approval Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 180,
      },
      {
        accessorKey: 'period',
        header: 'Period',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 200,
      },
      {
        accessorKey: 'dataSource',
        header: 'Data Source',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 150,
      },
      {
        accessorKey: 'picIdx',
        header: 'PIC IDX',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 120,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
        size: 120,
      },
      {
        accessorKey: 'submitDate',
        header: 'Submit Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee-approval/approval-record/${row.original.id}`}>
            <Icons.Info className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 80,
      },
    ],
    [onAllRowsSelectionChange, onRowSelectionChange],
  )

  return (
    <TableCard
      title='Approval Record'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Invoice'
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
              title='Declined Approval Record'
              description='Are you sure you want to declined this approval record? This action cannot be undone.'
            />
            <ApproveAlertDialog
              open={openApprove}
              onOpenChange={setOpenApprove}
              onApprove={handleApprove}
              confirmTitle='Approve Approval Record'
              confirmDesc='Are you sure you want to approve this approval record?'
              approveText='Approve'
              cancelText='Cancel'
              successTitle='Success - Approved'
              successDesc='Approval record has been approved successfully'
            />
          </div>
        )
      }
    />
  )
}

export default ApprovalRecordTable
