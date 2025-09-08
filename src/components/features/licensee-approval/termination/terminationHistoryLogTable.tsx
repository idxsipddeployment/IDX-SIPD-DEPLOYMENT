import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'

interface TerminationHistoryLogData {
  id: string
  licenseeName: string
  log: string
  user: string
  userLevel: string
  date: string
}

interface TerminationHistoryLogTableProps {
  data?: TerminationHistoryLogData[]
}

const DUMMY_DATA: TerminationHistoryLogData[] = [
  {
    id: '1',
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'New Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Edit Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '3',
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'New Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '4',
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Edit Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '5',
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'New Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '6',
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Edit Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '7',
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'New Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '8',
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Edit Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '9',
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'New Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '10',
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Edit Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '11',
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'New Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
  {
    id: '12',
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Edit Licensee',
    user: 'Dimas Adhikoro',
    userLevel: '1',
    date: '09 August 2024 12:40:28',
  },
]

const TerminationHistoryLogTable = ({ data = DUMMY_DATA }: TerminationHistoryLogTableProps) => {
  const columns = useMemo<ColumnDef<TerminationHistoryLogData, any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeName} />,
        size: 200,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ row }) => <Cell.Text value={row.original.log} />,
        size: 150,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: ({ row }) => <Cell.Text value={row.original.user} />,
        size: 150,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: ({ row }) => <Cell.Text value={row.original.userLevel} />,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => <Cell.Text value={row.original.date} />,
        size: 180,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='History Log'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Product Data'
    />
  )
}

export default TerminationHistoryLogTable
