import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import { useRouter } from 'next/router'

interface ProductSubscriptionType {
  id: number
  productName: string
  productType: string
  status: string
  subscriptionStart: string
}

const ProductSubscriptionTable = () => {
  const router = useRouter()
  const subscribedProducts: ProductSubscriptionType[] = [
    {
      id: 1,
      productName: 'IDX ITCH Total View',
      productType: 'IDX Market Data',
      status: 'Subscribed',
      subscriptionStart: '09 August 2024',
    },
    {
      id: 2,
      productName: 'Sri Kehati',
      productType: 'IDX Index License',
      status: 'In Progress',
      subscriptionStart: '09 August 2024',
    },
    {
      id: 3,
      productName: 'IDX Equity Real Time 5 Level Market Depth',
      productType: 'IDX Market Data',
      status: 'Terminated',
      subscriptionStart: '09 August 2024',
    },
    {
      id: 4,
      productName: 'IHSG',
      productType: 'IDX Index License',
      status: 'Subscribed',
      subscriptionStart: '09 August 2024',
    },
  ]

  const columns = useMemo<ColumnDef<ProductSubscriptionType>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 250,
      },
      {
        accessorKey: 'productType',
        header: 'Product Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'subscriptionStart',
        header: 'Subscription Start',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
            onClick={() => router.push(`/portal/product/product-subscription-order/${row.original.id}`)}
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Subscribed Product'
      columns={columns}
      data={{ data: subscribedProducts }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Product'
      isAccordion={true}
      accordionWithCardBorder={true}
    />
  )
}

export default ProductSubscriptionTable
