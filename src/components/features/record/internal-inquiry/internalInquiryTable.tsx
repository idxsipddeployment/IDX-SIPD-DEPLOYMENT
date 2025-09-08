import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

// --- Types ---
interface InquiryRecordData {
  id: number
  ticketNumber: string
  name: string
  role: string
  division: string
  picIdx: string
  status: string
  submitDate: string
}

// --- Dummy Data ---
const DUMMY_INQUIRY_RECORD_DATA: InquiryRecordData[] = [
  {
    id: 1,
    ticketNumber: '#00125',
    name: 'James Taylor',
    role: 'Content Strategist',
    division: 'Marketing',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 2,
    ticketNumber: '#00126',
    name: 'Olivia Martinez',
    role: 'Customer Support',
    division: 'Operations',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 3,
    ticketNumber: '#00127',
    name: 'Daniel Lee',
    role: 'Sales Executive',
    division: 'Sales',
    picIdx: '-',
    status: 'New Record',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 4,
    ticketNumber: '#00128',
    name: 'Sophia Clark',
    role: 'HR Specialist',
    division: 'Human Resources',
    picIdx: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 5,
    ticketNumber: '#00129',
    name: 'Benjamin Lewis',
    role: 'DevOps Engineer',
    division: 'Development',
    picIdx: 'Dimas Adhikoro',
    status: 'Waiting Approval',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 6,
    ticketNumber: '#00130',
    name: 'Chloe Walker',
    role: 'Graphic Designer',
    division: 'Design',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 7,
    ticketNumber: '#00131',
    name: 'Lucas Hall',
    role: 'SEO Specialist',
    division: 'Marketing',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 8,
    ticketNumber: '#00132',
    name: 'Mia Young',
    role: 'Product Owner',
    division: 'Product',
    picIdx: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 9,
    ticketNumber: '#00133',
    name: 'Lucas Hall',
    role: 'SEO Specialist',
    division: 'Marketing',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 10,
    ticketNumber: '#00134',
    name: 'Mia Young',
    role: 'Product Owner',
    division: 'Product',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 11,
    ticketNumber: '#00135',
    name: 'Lucas Hall',
    role: 'SEO Specialist',
    division: 'Marketing',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:48:28',
  },
  {
    id: 12,
    ticketNumber: '#00136',
    name: 'Mia Young',
    role: 'Product Owner',
    division: 'Product',
    picIdx: 'Ananda Budi',
    status: 'Declined',
    submitDate: '09 August 2024 12:48:28',
  },
]

// --- Component ---
const InternalInquiryTable = () => {
  // --- Columns ---
  const inquiryColumns: ColumnDef<InquiryRecordData>[] = [
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
      size: 60,
    },
    {
      accessorKey: 'ticketNumber',
      header: 'Ticket Number',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 160,
    },
    {
      accessorKey: 'role',
      header: 'Role',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 160,
    },
    {
      accessorKey: 'division',
      header: 'Division',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'picIdx',
      header: 'PIC IDX',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />, // Use status chip
      size: 120,
    },
    {
      accessorKey: 'submitDate',
      header: 'Submit Date',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/record/internal-inquiry/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Internal Inquiry Data'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={inquiryColumns}
      data={{ data: DUMMY_INQUIRY_RECORD_DATA }}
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
          href='/record/internal-inquiry/add-internal-inquiry'
        >
          Add New Record
        </Button>
      }
    />
  )
}

export default InternalInquiryTable
