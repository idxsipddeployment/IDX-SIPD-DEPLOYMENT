import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { useMemo } from 'react'
import Link from 'next/link'
import { ColumnDef } from '@tanstack/react-table'

const DUMMY_MANUAL_PRODUCT_DATA = [
  {
    id: 1,
    manualName: 'How to Add a New Product',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 2,
    manualName: 'How to Edit Product Details',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 3,
    manualName: 'How to Manage Product Categories',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 4,
    manualName: 'How to Upload & Manage Images',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
  {
    id: 5,
    manualName: 'How to Set Product Pricing',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 6,
    manualName: 'How to Configure Product Variants',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 7,
    manualName: 'How to Track Inventory Levels',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 8,
    manualName: 'How to Import Bulk Products',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
  {
    id: 9,
    manualName: 'How to Export Your Product Catalog',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 10,
    manualName: 'How to Create Product Bundles',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
  {
    id: 11,
    manualName: 'How to Archive or Disable Products',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
  {
    id: 12,
    manualName: 'How to Set Up Automated Price Updates',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
]

const ManualProductTable = () => {
  const columns: ColumnDef<any>[] = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'manualName',
        header: 'Manual Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 220,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.createdDate} />
            <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
          </div>
        ),
        size: 160,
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
          <Link href={`/guide-and-help/manual-book/manual-product/${row.original.id}`}>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Product Manual Book List'
      searchPlaceholder='Search Manual Product'
      icon={<Icons.Bookmark2 className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_MANUAL_PRODUCT_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      actionButtons={
        <Button
          className='btn-brand btn-sm'
          icon={<Icons.Plus className='w-4 h-4' />}
          iconPosition='left'
          href='/guide-and-help/manual-book/manual-product/add-manual-product'
        >
          Add Manual Product
        </Button>
      }
    />
  )
}

export default ManualProductTable
