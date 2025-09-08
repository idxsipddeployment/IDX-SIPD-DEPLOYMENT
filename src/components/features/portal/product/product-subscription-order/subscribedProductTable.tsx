import TableCard from '@/components/ui/table/tableCard'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

// --- Types ---
interface SubscribedProductData {
  id: number
  productName: string
  productType: string
  status: string
  subscriptionStart: string
}

// --- Dummy Data ---
const DUMMY_SUBSCRIBED_PRODUCT_DATA: SubscribedProductData[] = [
  {
    id: 1,
    productName: 'IDX Itch Total View',
    productType: 'IDX Market Data',
    status: 'Subscribed',
    subscriptionStart: '09 August 2024',
  },
  {
    id: 2,
    productName: 'Sri Kehati',
    productType: 'IDX Index License',
    status: 'Subscribed',
    subscriptionStart: '09 August 2024',
  },
  {
    id: 3,
    productName: 'IDX Itch Total View',
    productType: 'IDX Market Data',
    status: 'Terminated',
    subscriptionStart: '09 August 2024',
  },
  {
    id: 4,
    productName: 'Sri Kehati',
    productType: 'IDX Index License',
    status: 'Subscribed',
    subscriptionStart: '09 August 2024',
  },
]

// --- Component ---
const SubscribedProductTable = () => {
  // --- Columns ---
  const subscribedProductColumns: ColumnDef<SubscribedProductData>[] = [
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
      accessorKey: 'productType',
      header: 'Product Type',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 200,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'subscriptionStart',
      header: 'Subscription Start',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 150,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/portal/product/product-subscription-order/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Product Subscription & Order'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={subscribedProductColumns}
      data={{ data: DUMMY_SUBSCRIBED_PRODUCT_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
    />
  )
}

export default SubscribedProductTable
