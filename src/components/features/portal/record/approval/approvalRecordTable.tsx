import { useMemo } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { ApprovalRecord, APPROVAL_RECORDS } from '@/CONSTANT/DATA/APPROVAL'

interface ApprovalRecordTableProps {
  data?: ApprovalRecord[]
}

const ApprovalRecordTable = ({ data = APPROVAL_RECORDS }: ApprovalRecordTableProps) => {
  const router = useRouter()

  const columns = useMemo<ColumnDef<ApprovalRecord>[]>(
    () => [
      {
        accessorKey: 'index',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'ticketNumber',
        header: 'Ticket Number',
        cell: ({ getValue }) => <Cell.Text value={getValue() as string} />,
      },
      {
        accessorKey: 'approvalType',
        header: 'Approval Type',
        cell: ({ getValue }) => <Cell.Text value={getValue() as string} />,
      },
      {
        accessorKey: 'period',
        header: 'Period',
        cell: ({ getValue }) => <Cell.Text value={getValue() as string} />,
      },
      {
        accessorKey: 'dataSource',
        header: 'Data Source',
        cell: ({ getValue }) => {
          const value = getValue() as string
          return <Cell.Text value={value === '-' ? '-' : value} />
        },
      },
      {
        accessorKey: 'picIdx',
        header: 'PIC IDX',
        cell: ({ getValue }) => {
          const value = getValue() as string
          return <Cell.Text value={value === '-' ? '-' : value} />
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'submitDate',
        header: 'Submit Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <span className='plabs-body-regular-14 text-greyscale-9'>{record.submitDate}</span>
              <span className='plabs-body-regular-12 text-greyscale-6'>{record.submitTime}</span>
            </div>
          )
        },
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/record/approval/${row.original.id}`)}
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
      title='Approval Record Data'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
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
          onClick={() => router.push('/portal/record/approval/new')}
          icon={<Icons.Plus className='w-4 h-4 mr-2' />}
        >
          Add New Record
        </Button>
      }
    />
  )
}

export default ApprovalRecordTable
