import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import DetailCard from '@/components/ui/common/detailCard'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'
import Link from 'next/link'

const DUMMY_DATA = [
  { tier: 1, marketCategory: 'Equity', price: { idr: '3.000.000', usd: '100' } },
  { tier: 2, marketCategory: 'Derivative', price: { idr: '1.500.000', usd: '50' } },
]

const MarketDataLogCard = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'tier',
        header: 'Tier',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 80,
      },
      {
        accessorKey: 'marketCategory',
        header: 'Market Category',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 500,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <span>IDR {row.original.price.idr}</span>
            <span className='text-xs text-gray-500'>USD {row.original.price.usd}</span>
          </div>
        ),
        size: 80,
      },
      {
        id: 'action',
        header: 'Action',
        cell: () => (
          <Link href='/product/product-control/one-time-purchase/equity/1' className='w-min h-min'>
            <Icons.Info className='text-gray-500 size-5' />
          </Link>
        ),
        size: 80,
      },
    ],
    [],
  )

  const actionButtons = (
    <Button
      className='btn-brand btn-sm whitespace-nowrap'
      icon='plus'
      href='/product/product-control/one-time-purchase/equity/add-new-equity'
    >
      Add New Market Category Price
    </Button>
  )

  return (
    <DetailCard
      title='Market Data Log'
      icon={<Icons.File className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <FormAccordion title='Market Data Log Price Information'>
        <DataTable columns={columns} dataQuery={{ data: DUMMY_DATA }} isLoading={false} isServerSide={false} />
      </FormAccordion>
    </DetailCard>
  )
}

export default MarketDataLogCard
