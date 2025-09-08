import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

// --- Types ---
interface ProductData {
  id: number
  productName: string
  usagePurpose: string
  distributionMethod: string
  distributionMethod2: string
  marketCategory: string
  creator: string
  status: string
}

// --- Dummy Data ---
const DUMMY_PRODUCT_DATA: ProductData[] = [
  {
    id: 1,
    productName: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 2,
    productName: 'IDX Non Display Usage',
    usagePurpose: 'Non Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Draft',
  },
  {
    id: 3,
    productName: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 4,
    productName: 'IDX Non Display Usage',
    usagePurpose: 'Non Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Waiting Approval',
  },
  {
    id: 5,
    productName: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 6,
    productName: 'IDX Non Display Usage',
    usagePurpose: 'Non Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Declined',
  },
  {
    id: 7,
    productName: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 8,
    productName: 'IDX Non Display Usage',
    usagePurpose: 'Non Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
  {
    id: 9,
    productName: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 10,
    productName: 'IDX Non Display Usage',
    usagePurpose: 'Non Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
  {
    id: 11,
    productName: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 12,
    productName: 'IDX Non Display Usage',
    usagePurpose: 'Non Display',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    marketCategory: 'Equity/Derivative',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
]

// --- Component ---
const ProductDataTable = () => {
  // --- Columns ---
  const productColumns: ColumnDef<ProductData>[] = [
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
      size: 200,
    },
    {
      accessorKey: 'usagePurpose',
      header: 'Usage Purpose',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'distributionMethod',
      header: 'Distribution Method',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'distributionMethod2',
      header: 'Distribution Method',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'marketCategory',
      header: 'Market Category',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 130,
    },
    {
      accessorKey: 'creator',
      header: 'Creator',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 140,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      size: 100,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/product/product-data/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Product Data'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={productColumns}
      data={{ data: DUMMY_PRODUCT_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      canFilter={true}
      canSearch={true}
      actionButtons={
        <Button
          className='btn-brand btn-sm'
          icon={<Icons.Plus className='w-4 h-4' />}
          iconPosition='left'
          href='/product/product-data/add-product-data'
        >
          Add New Product
        </Button>
      }
    />
  )
}

export default ProductDataTable
