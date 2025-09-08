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
  company: string
  type: string
  domicile: string
  email: string
  pic: string
  status: string
  submitDate: string
}

// --- Dummy Data ---
const DUMMY_INQUIRY_RECORD_DATA: InquiryRecordData[] = [
  {
    id: 1,
    ticketNumber: '#00125',
    name: 'Jane Smith',
    company: 'PT Bank Central Asia',
    type: 'Technical',
    domicile: 'Foreign USA',
    email: 'edi@bca.co.id',
    pic: 'Dimas Adhikoro',
    status: 'Completed',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 2,
    ticketNumber: '#00126',
    name: 'Michael Johnson',
    company: 'Stark Enterprise',
    type: 'Administrative',
    domicile: 'Local',
    email: 'bagas@stark.com',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 3,
    ticketNumber: '#00127',
    name: 'Emily Davis',
    company: 'PT Bank Central Asia',
    type: 'Technical',
    domicile: 'Foreign Germany',
    email: 'edi@bca.co.id',
    pic: '-',
    status: 'New Record',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 4,
    ticketNumber: '#00128',
    name: 'Chris Lee',
    company: 'Stark Enterprise',
    type: 'Administrative',
    domicile: 'Local',
    email: 'bagas@stark.com',
    pic: '-',
    status: 'Spam',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 5,
    ticketNumber: '#00129',
    name: 'Patricia Brown',
    company: 'PT Bank Central Asia',
    type: 'Technical',
    domicile: 'Foreign USA',
    email: 'edi@bca.co.id',
    pic: 'Dimas Adhikoro',
    status: 'Completed',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 6,
    ticketNumber: '#00130',
    name: 'David Wilson',
    company: 'Stark Enterprise',
    type: 'Administrative',
    domicile: 'Local',
    email: 'bagas@stark.com',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 7,
    ticketNumber: '#00131',
    name: 'Laura Martin',
    company: 'PT Bank Central Asia',
    type: 'Technical',
    domicile: 'Foreign Germany',
    email: 'edi@bca.co.id',
    pic: 'Dimas Adhikoro',
    status: 'Completed',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 8,
    ticketNumber: '#00132',
    name: 'James Thompson',
    company: 'Stark Enterprise',
    type: 'Administrative',
    domicile: 'Local',
    email: 'bagas@stark.com',
    pic: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 9,
    ticketNumber: '#00133',
    name: 'Linda Garcia',
    company: 'PT Bank Central Asia',
    type: 'Technical',
    domicile: 'Foreign Germany',
    email: 'edi@bca.co.id',
    pic: 'Dimas Adhikoro',
    status: 'Completed',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 10,
    ticketNumber: '#00134',
    name: 'Robert Martinez',
    company: 'Stark Enterprise',
    type: 'Administrative',
    domicile: 'Local',
    email: 'bagas@stark.com',
    pic: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 11,
    ticketNumber: '#00135',
    name: 'Jessica Rodriguez',
    company: 'PT Bank Central Asia',
    type: 'Technical',
    domicile: 'Foreign Germany',
    email: 'edi@bca.co.id',
    pic: 'Dimas Adhikoro',
    status: 'Completed',
    submitDate: '09 August 2024 12:49:28',
  },
  {
    id: 12,
    ticketNumber: '#00136',
    name: 'William Hernandez',
    company: 'Stark Enterprise',
    type: 'Administrative',
    domicile: 'Local',
    email: 'bagas@stark.com',
    pic: '-',
    status: 'Spam',
    submitDate: '09 August 2024 12:49:28',
  },
]

// --- Component ---
const InquirySalesPipelineRecordTable = () => {
  // --- Columns ---
  const columns: ColumnDef<InquiryRecordData>[] = [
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
      accessorKey: 'name',
      header: 'Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'company',
      header: 'Company',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'type',
      header: 'Type',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'domicile',
      header: 'Domicile',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'pic',
      header: 'PIC IDX',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      size: 100,
    },
    {
      accessorKey: 'submitDate',
      header: 'Submit Date',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 160,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/record/inquiry-sales-pipeline-record/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Inquiry Record'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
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
          href='/record/inquiry-sales-pipeline-record/add-inquiry-sales-pipeline-record'
        >
          Add New Record
        </Button>
      }
    />
  )
}

export default InquirySalesPipelineRecordTable
