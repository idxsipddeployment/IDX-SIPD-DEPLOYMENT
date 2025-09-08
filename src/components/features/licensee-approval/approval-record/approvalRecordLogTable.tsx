import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'

interface ApprovalRecordLogData {
  id: string
  users: string
  log: string
  userLevel: string
  date: string
}

const DUMMY_LOG_DATA: ApprovalRecordLogData[] = [
  {
    id: '1',
    users: 'Dimas Adhikoro',
    log: 'Change Status to Contacted',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    users: 'Ananda Budi',
    log: 'Create Approval Record',
    userLevel: '2',
    date: '09 August 2024 12:35:15',
  },
  {
    id: '3',
    users: 'Edi Rahmadi',
    log: 'Submit Approval Request',
    userLevel: '3',
    date: '09 August 2024 12:30:00',
  },
]

interface ApprovalRecordLogTableProps {
  data?: ApprovalRecordLogData[]
}

const ApprovalRecordLogTable = ({ data = DUMMY_LOG_DATA }: ApprovalRecordLogTableProps) => {
  const columns = useMemo<ColumnDef<ApprovalRecordLogData, any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'users',
        header: 'Users',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 150,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 200,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 180,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Inquiry Log'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default ApprovalRecordLogTable
