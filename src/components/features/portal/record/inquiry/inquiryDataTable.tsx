import { useMemo } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { InquiryRecord, INQUIRY_RECORDS } from '@/CONSTANT/DATA/INQUIRY'

interface InquiryDataTableProps {
  data?: InquiryRecord[]
}

const InquiryDataTable = ({ data = INQUIRY_RECORDS }: InquiryDataTableProps) => {
  const router = useRouter()

  const columns = useMemo<ColumnDef<InquiryRecord, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      },
      {
        accessorKey: 'ticketNumber',
        header: 'Ticket Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'inquiryType',
        header: 'Inquiry Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'picIdx',
        header: 'PIC IDX',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'submitDate',
        header: 'Submit Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.submitDate} />
            <Cell.Text value={row.original.submitTime} className='text-xs text-greyscale-6' />
          </div>
        ),
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/record/inquiry/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  return (
    <TableCard
      title='Inquiry Data'
      icon={<Icons.FolderIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      actionButtons={
        <Button
          onClick={() => router.push('/portal/record/inquiry/contact')}
          icon={<Icons.Plus className='w-4 h-4 mr-2' />}
        >
          Add New Record
        </Button>
      }
    />
  )
}

export default InquiryDataTable
