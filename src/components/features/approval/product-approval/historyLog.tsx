import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const HistoryLog = () => {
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
        accessorKey: 'productName',
        header: 'Product Name',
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
      title='History Log'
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

export default HistoryLog

const DUMMY_LOG_DATA = [
  {
    id: 1,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 2,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 3,
    productName: 'Bulk Import',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 4,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 5,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 6,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 7,
    productName: 'Bulk Import',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 8,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 9,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 10,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 11,
    productName: 'Bulk Import',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
  {
    id: 12,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
  },
]
