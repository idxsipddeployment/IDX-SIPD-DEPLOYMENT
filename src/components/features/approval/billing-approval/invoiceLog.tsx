import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const InvoiceLog = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Company Name',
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
        size: 160,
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
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Invoice Log'
      icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default InvoiceLog

const DUMMY_LOG_DATA = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'Update Invoice',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024\n12:40:28',
  },
  {
    id: 2,
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Update Invoice',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024\n12:40:28',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia TBK',
    log: 'Update Invoice',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024\n12:40:28',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise Pte Ltd',
    log: 'Update Invoice',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024\n12:40:28',
  },
]
