import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

interface OneTimePurchaseOnDemand {
  id: number
  productName: string
  idrPrice: string
  usdPrice: string
  creator: string
  status: string
}

const columns: ColumnDef<OneTimePurchaseOnDemand>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
    size: 60,
  },
  {
    accessorKey: 'productName',
    header: 'Product Name',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 250,
  },
  {
    accessorKey: 'idrPrice',
    header: 'IDR Price',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 150,
  },
  {
    accessorKey: 'usdPrice',
    header: 'USD Price',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 120,
  },
  {
    accessorKey: 'creator',
    header: 'Creator',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 150,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => <Cell.Status value={info.getValue() as string} />,
    size: 120,
  },
  {
    id: 'action',
    header: 'Action',
    cell: ({ row }) => (
      <Link href={`/product/product-one-time-purchase/${row.original.id}`}>
        <Icons.InfoIcon className='text-gray-500 size-5' />
        <span className='sr-only'>View Details</span>
      </Link>
    ),
    size: 80,
  },
]

const DUMMY_DATA: OneTimePurchaseOnDemand[] = [
  {
    id: 1,
    productName: 'On Demand Trading Status',
    idrPrice: '1,956,383.00',
    usdPrice: '200',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 2,
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    creator: 'Dimas Adhikoro',
    status: 'Draft',
  },
  {
    id: 3,
    productName: 'On Demand Trading Status',
    idrPrice: '1,956,383.00',
    usdPrice: '200',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 4,
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    creator: 'Dimas Adhikoro',
    status: 'Waiting Approval',
  },
  {
    id: 5,
    productName: 'On Demand Trading Status',
    idrPrice: '1,956,383.00',
    usdPrice: '200',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 6,
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    creator: 'Dimas Adhikoro',
    status: 'Rejected',
  },
  {
    id: 7,
    productName: 'On Demand Trading Status',
    idrPrice: '1,956,383.00',
    usdPrice: '200',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 8,
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
  {
    id: 9,
    productName: 'On Demand Trading Status',
    idrPrice: '1,956,383.00',
    usdPrice: '200',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 10,
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
  {
    id: 11,
    productName: 'On Demand Trading Status',
    idrPrice: '1,956,383.00',
    usdPrice: '200',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 12,
    productName: 'On Demand Tick Status, Stock Data, and Equity',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
]

const OneTimePurchaseOnDemandTable = () => {
  return (
    <TableCard
      title='Product One Time Purchase On Demand'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      canFilter={true}
      canSearch={true}
      actionButtons={
        <div className='flex gap-2'>
          <Button
            className='btn-brand btn-sm'
            icon={<Icons.Plus className='w-4 h-4' />}
            iconPosition='left'
            href='/product/product-one-time-purchase/add-one-time-purchase'
          >
            Add New Product
          </Button>
        </div>
      }
    />
  )
}

export default OneTimePurchaseOnDemandTable
