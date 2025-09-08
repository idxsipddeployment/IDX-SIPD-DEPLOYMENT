import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'

// --- Types ---
interface HistoryLogData {
  id: number
  productName: string
  log: string
  user: string
  userLevel: number
  createdDate: string
  createdTime: string
}

// --- Dummy Data ---
const DUMMY_HISTORY_LOG_DATA: HistoryLogData[] = [
  {
    id: 1,
    productName: 'IDX Equity Real Time 5 Level Mar...',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 2,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 3,
    productName: 'Bulk Import',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 4,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 5,
    productName: 'IDX Equity Real Time 5 Level Mar...',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 6,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 7,
    productName: 'Bulk Import',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 8,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 9,
    productName: 'IDX Equity Real Time 5 Level Mar...',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 10,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 11,
    productName: 'Bulk Import',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 12,
    productName: 'IDX Derivative EoD',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
  },
]

// --- Component ---
const ProductHistoryLogTable = () => {
  // --- Columns ---
  const historyLogColumns: ColumnDef<HistoryLogData>[] = [
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      size: 60,
    },
    {
      accessorKey: 'productName',
      header: 'Product Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 250,
    },
    {
      accessorKey: 'log',
      header: 'Log',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'user',
      header: 'User',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 150,
    },
    {
      accessorKey: 'userLevel',
      header: 'User Level',
      cell: (info) => <Cell.Text value={info.getValue() as number} />,
      size: 100,
    },
    {
      accessorKey: 'date',
      header: 'Date',
      cell: ({ row }) => (
        <div className='flex flex-col'>
          <Cell.Text value={row.original.createdDate} />
          <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
        </div>
      ),
      size: 150,
    },
  ]

  return (
    <TableCard
      title='History Log'
      icon={<Icons.ContractIcon className='text-brand size-6' />}
      columns={historyLogColumns}
      data={{ data: DUMMY_HISTORY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
    />
  )
}

export default ProductHistoryLogTable
