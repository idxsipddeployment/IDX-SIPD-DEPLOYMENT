import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { useRouter } from 'next/router'
interface ProductPurchaseType {
  id: number
  productName: string
  type: string
  period: string
  status: string
  subscriptionStart: string
}

const ProductPurchaseTable = () => {
  const router = useRouter()
  const purchasedProducts: ProductPurchaseType[] = [
    {
      id: 1,
      productName: 'IDX Market Data log',
      type: 'Historical',
      period: 'January 2025',
      status: 'Paid',
      subscriptionStart: '09 August 2024',
    },
    {
      id: 2,
      productName: 'IDX Equity & Derivative Log Data 20 April - 20 June 2025',
      type: 'On Demand',
      period: '-',
      status: 'Paid',
      subscriptionStart: '09 August 2024',
    },
  ]

  const columns = useMemo<ColumnDef<ProductPurchaseType>[]>(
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
        size: 300,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'period',
        header: 'Period',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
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
      title='Purchased Product'
      columns={columns}
      data={{ data: purchasedProducts }}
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

export default ProductPurchaseTable
