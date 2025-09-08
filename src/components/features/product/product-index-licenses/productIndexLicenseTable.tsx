import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'

interface ProductIndexLicense {
  id: number
  productName: string
  productClassification: string
  licenseType: string
  indexType: string
  creator: string
  status: string
}

const columns: ColumnDef<ProductIndexLicense>[] = [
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
    accessorKey: 'productClassification',
    header: 'Product Classification',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 180,
  },
  {
    accessorKey: 'licenseType',
    header: 'License Type',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 150,
  },
  {
    accessorKey: 'indexType',
    header: 'Index Type',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 150,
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
      <Link href={`/product/product-index-license/${row.original.id}`}>
        <Icons.InfoIcon className='text-gray-500 size-5' />
        <span className='sr-only'>View Details</span>
      </Link>
    ),
    size: 80,
  },
]

const DUMMY_DATA: ProductIndexLicense[] = [
  {
    id: 1,
    productName: 'ESG Sector Leaders (IDX KEHATI)',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 2,
    productName: 'IHSG',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'Partnership',
    creator: 'Dimas Adhikoro',
    status: 'Draft',
  },
  {
    id: 3,
    productName: 'ESG Sector Leaders (IDX KEHATI)',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 4,
    productName: 'IHSG',
    productClassification: 'IDX Index License',
    licenseType: 'Exchange Member',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Waiting Approval',
  },
  {
    id: 5,
    productName: 'ESG Sector Leaders (IDX KEHATI)',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 6,
    productName: 'IHSG',
    productClassification: 'IDX Index License',
    licenseType: 'Exchange Member',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Rejected',
  },
  {
    id: 7,
    productName: 'ESG Sector Leaders (IDX KEHATI)',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'Partnership',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 8,
    productName: 'IHSG',
    productClassification: 'IDX Index License',
    licenseType: 'Exchange Member',
    indexType: 'Partnership',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
  {
    id: 9,
    productName: 'ESG Sector Leaders (IDX KEHATI)',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 10,
    productName: 'IHSG',
    productClassification: 'IDX Index License',
    licenseType: 'Exchange Member',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
  {
    id: 11,
    productName: 'ESG Sector Leaders (IDX KEHATI)',
    productClassification: 'IDX Index License',
    licenseType: 'Data Vendor',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Active',
  },
  {
    id: 12,
    productName: 'IHSG',
    productClassification: 'IDX Index License',
    licenseType: 'Exchange Member',
    indexType: 'IDX',
    creator: 'Dimas Adhikoro',
    status: 'Deactive',
  },
]

const ProductIndexLicenseTable = () => {
  return (
    <TableCard
      title='Product Index License'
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
            href='/product/product-index-license/add-product-index-license'
          >
            Add New Product
          </Button>
        </div>
      }
    />
  )
}

export default ProductIndexLicenseTable
