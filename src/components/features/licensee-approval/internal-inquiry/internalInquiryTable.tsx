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

interface InternalInquiryData {
  id: string
  ticketNumber: string
  name: string
  role: string
  division: string
  picIdx: string
  status: string
  submitDate: string
}

const DUMMY_DATA: InternalInquiryData[] = [
  {
    id: '1',
    ticketNumber: '#00125',
    name: 'James Taylor',
    role: 'Content Strategist',
    division: 'Marketing',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '2',
    ticketNumber: '#00126',
    name: 'Olivia Martinez',
    role: 'Customer Support',
    division: 'Operations',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '3',
    ticketNumber: '#00127',
    name: 'Daniel Lee',
    role: 'Sales Executive',
    division: 'Sales',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '4',
    ticketNumber: '#00128',
    name: 'Sarah Johnson',
    role: 'HR Specialist',
    division: 'Human Resources',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '5',
    ticketNumber: '#00129',
    name: 'Michael Chen',
    role: 'DevOps Engineer',
    division: 'Development',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '6',
    ticketNumber: '#00130',
    name: 'Emily Davis',
    role: 'Graphic Designer',
    division: 'Design',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '7',
    ticketNumber: '#00131',
    name: 'David Wilson',
    role: 'SEO Specialist',
    division: 'Marketing',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '8',
    ticketNumber: '#00132',
    name: 'Lisa Brown',
    role: 'Product Owner',
    division: 'Product',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '9',
    ticketNumber: '#00133',
    name: 'Robert Garcia',
    role: 'Content Strategist',
    division: 'Marketing',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '10',
    ticketNumber: '#00134',
    name: 'Jennifer White',
    role: 'Customer Support',
    division: 'Operations',
    picIdx: 'Ananda Budi',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '11',
    ticketNumber: '#00135',
    name: 'Thomas Anderson',
    role: 'Sales Executive',
    division: 'Sales',
    picIdx: 'Dimas Adhikoro',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
  {
    id: '12',
    ticketNumber: '#00136',
    name: 'Amanda Clark',
    role: 'HR Specialist',
    division: 'Human Resources',
    picIdx: '-',
    status: 'Need Approval',
    submitDate: '09 August 2024, 12:40:28',
  },
]

interface InternalInquiryTableProps {
  data?: InternalInquiryData[]
}

const InternalInquiryTable = ({ data = DUMMY_DATA }: InternalInquiryTableProps) => {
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

  const columns = useMemo<ColumnDef<InternalInquiryData, any>[]>(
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
        accessorKey: 'ticketNumber',
        header: 'Ticket Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 120,
      },
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 150,
      },
      {
        accessorKey: 'role',
        header: 'Role',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 150,
      },
      {
        accessorKey: 'division',
        header: 'Division',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 120,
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
          <Link href={`/licensee-approval/internal-inquiry/${row.original.id}`}>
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
      title='Internal Inquiry'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Internal Inquiry'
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
              title='Declined Internal Inquiry'
              description='Are you sure you want to declined this internal inquiry? This action cannot be undone.'
            />
            <ApproveAlertDialog
              open={openApprove}
              onOpenChange={setOpenApprove}
              onApprove={handleApprove}
              confirmTitle='Approve Internal Inquiry'
              confirmDesc='Are you sure you want to approve this internal inquiry?'
              approveText='Approve'
              cancelText='Cancel'
              successTitle='Success - Approved'
              successDesc='Internal inquiry has been approved successfully'
            />
          </div>
        )
      }
    />
  )
}

export default InternalInquiryTable
