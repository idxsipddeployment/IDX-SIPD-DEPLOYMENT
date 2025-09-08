import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

// --- Types ---
interface ApprovalRecordData {
  id: number
  ticketNumber: string
  companyName: string
  approvalType: string
  period: string
  dataSource: string
  pic: string
  status: string
  submitDate: string
}

// --- Dummy Data ---
const DUMMY_APPROVAL_RECORD_DATA: ApprovalRecordData[] = [
  {
    id: 1,
    ticketNumber: '#00125',
    companyName: 'PT Bank Central Asia',
    approvalType: 'Others',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 2,
    ticketNumber: '#00126',
    companyName: 'Stark Enterprise',
    approvalType: 'Data Display Collaboration',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 3,
    ticketNumber: '#00127',
    companyName: 'PT Bank Central Asia',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: '-',
    status: 'New Record',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 4,
    ticketNumber: '#00128',
    companyName: 'Stark Enterprise',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 5,
    ticketNumber: '#00129',
    companyName: 'PT Bank Central Asia',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Dimas Adhikoro',
    status: 'Waiting Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 6,
    ticketNumber: '#00130',
    companyName: 'Stark Enterprise',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 7,
    ticketNumber: '#00131',
    companyName: 'PT Bank Central Asia',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 8,
    ticketNumber: '#00132',
    companyName: 'Stark Enterprise',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 9,
    ticketNumber: '#00133',
    companyName: 'PT Bank Central Asia',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 10,
    ticketNumber: '#00134',
    companyName: 'Stark Enterprise',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 11,
    ticketNumber: '#00135',
    companyName: 'PT Bank Central Asia',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: 12,
    ticketNumber: '#00136',
    companyName: 'Stark Enterprise',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    pic: 'Ananda Budi',
    status: 'Declined',
    submitDate: '09 August 2024 12:40:28',
  },
]

// --- Component ---
const ApprovalRecordTable = () => {
  // --- Columns ---
  const columns: ColumnDef<ApprovalRecordData>[] = [
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      size: 60,
    },
    {
      accessorKey: 'ticketNumber',
      header: 'Ticket Number',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'companyName',
      header: 'Company Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 200,
    },
    {
      accessorKey: 'approvalType',
      header: 'Approval Type',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'period',
      header: 'Period',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'dataSource',
      header: 'Data Source',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'pic',
      header: 'PIC/BC',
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
      accessorKey: 'submitDate',
      header: 'Submit Date',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/record/approval-record/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Approval Record Data'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_APPROVAL_RECORD_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
      actionButtons={
        <Button
          className='btn-brand btn-sm'
          icon={<Icons.Plus className='w-4 h-4' />}
          iconPosition='left'
          href='/record/approval-record/add-approval-record'
        >
          Add New Record
        </Button>
      }
    />
  )
}

export default ApprovalRecordTable
