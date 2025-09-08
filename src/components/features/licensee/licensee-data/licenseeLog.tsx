import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const LicenseeLog = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 220,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 80,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.date} />
            <Cell.Text value={row.original.time} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 120,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Licensee Log'
      icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default LicenseeLog

const DUMMY_LOG_DATA = [
  {
    id: 1,
    licenseeName: '', // Not shown in image, leave blank
    user: 'Ely Natalia',
    log: 'Subscribe New Product',
    userLevel: '-',
    date: '09 August 2024',
    time: '12:43:28',
  },
  {
    id: 2,
    licenseeName: '',
    user: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:43:28',
  },
  {
    id: 3,
    licenseeName: '',
    user: 'Henry Karl',
    log: 'Download Billing',
    userLevel: '-',
    date: '09 August 2024',
    time: '12:43:28',
  },
  {
    id: 4,
    licenseeName: '',
    user: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:43:28',
  },
]
