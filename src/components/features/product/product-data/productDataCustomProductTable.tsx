import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

// --- Types ---
interface CustomProductData {
  id: number
  productName: string
  productParent: string
  usagePurpose: string
  intendedUse: string
  distributionMethod: string
  distributionMethod2: string
  status: string
}

// --- Dummy Data ---
const DUMMY_CUSTOM_PRODUCT_DATA: CustomProductData[] = [
  {
    id: 1,
    productName: 'IDX Real Time Display Usage',
    productParent: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    intendedUse: 'Mobile',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    status: 'Active',
  },
  {
    id: 2,
    productName: 'IDX Derivative EoD',
    productParent: 'IDX ITCH Total View',
    usagePurpose: 'Display',
    intendedUse: 'Mobile',
    distributionMethod: 'Direct',
    distributionMethod2: 'Real Time',
    status: 'Active',
  },
]

// --- Component ---
const ProductDataCustomProductTable = () => {
  // --- Columns ---
  const customProductColumns: ColumnDef<CustomProductData>[] = [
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
      size: 180,
    },
    {
      accessorKey: 'productParent',
      header: 'Product Parent',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 150,
    },
    {
      accessorKey: 'usagePurpose',
      header: 'Usage Purpose',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'intendedUse',
      header: 'Intended Use',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 100,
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
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => <Cell.Status value={info.getValue() as string} />,
      size: 100,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/product/product-data/custom/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='Custom Product'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={customProductColumns}
      data={{ data: DUMMY_CUSTOM_PRODUCT_DATA }}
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
          href='/product/product-data/custom/add-custom-product'
        >
          Add New Product
        </Button>
      }
    />
  )
}

export default ProductDataCustomProductTable
