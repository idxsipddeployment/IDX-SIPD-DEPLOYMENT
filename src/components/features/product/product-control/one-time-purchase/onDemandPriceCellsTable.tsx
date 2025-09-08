import { Icons } from '@/components/ui/icons'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'
import Cell from '@/components/ui/table/cells'
import Link from 'next/link'

const DUMMY_CELLS_DATA = [
  {
    tier: 1,
    cellsNumber: '0 ≤ 10.000',
    price: { idr: 6, usd: 0.0006 },
    fee_auto: { idr: 75000, usd: 7.5 },
    fee_manual: { idr: 187500, usd: 15 },
    multiplier: 1.5,
  },
  {
    tier: 2,
    cellsNumber: '10.001 ≤ 100.000',
    price: { idr: 2, usd: 0.0002 },
    fee_auto: { idr: 130000, usd: 13 },
    fee_manual: { idr: 325000, usd: 25 },
    multiplier: 1.5,
  },
  {
    tier: 3,
    cellsNumber: '100.001 ≤ 10.000....',
    price: { idr: 1, usd: 0.0001 },
    fee_auto: { idr: 250000, usd: 25 },
    fee_manual: { idr: 625000, usd: 50 },
    multiplier: 1.5,
  },
  {
    tier: 4,
    cellsNumber: '≤ 100.000.001',
    price: { idr: 0.5, usd: 0.00005 },
    fee_auto: { idr: 600000, usd: 70 },
    fee_manual: { idr: 1500000, usd: 140 },
    multiplier: 1.5,
  },
]

const formatIndonesianCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID').format(value)
}

const OnDemandPriceCellsTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      { accessorKey: 'tier', header: 'Tier', cell: (info) => <Cell.Text value={info.getValue() as string} /> },
      {
        accessorKey: 'cellsNumber',
        header: 'Cells Number',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'price',
        header: 'Price per Cells',
        cell: ({ row }) => (
          <div>
            <span>IDR {formatIndonesianCurrency(row.original.price.idr)}</span> <br />
            <span className='text-xs text-gray-500'>USD {row.original.price.usd}</span>
          </div>
        ),
      },
      {
        accessorKey: 'fee_auto',
        header: 'Processing Fee (Automatic)',
        cell: ({ row }) => (
          <div>
            <span>IDR {formatIndonesianCurrency(row.original.fee_auto.idr)}</span> <br />
            <span className='text-xs text-gray-500'>USD {row.original.fee_auto.usd}</span>
          </div>
        ),
      },
      {
        accessorKey: 'fee_manual',
        header: 'Processing Fee (Manual)',
        cell: ({ row }) => (
          <div>
            <span>IDR {formatIndonesianCurrency(row.original.fee_manual.idr)}</span> <br />
            <span className='text-xs text-gray-500'>USD {row.original.fee_manual.usd}</span>
          </div>
        ),
      },
      {
        accessorKey: 'multiplier',
        header: 'Tier Multiplier',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        id: 'action',
        header: 'Action',
        cell: () => (
          <Link href='/product/product-control/one-time-purchase/cell-price/1' className='w-min h-min'>
            <Icons.Info className='text-gray-500 size-5' />
          </Link>
        ),
      },
    ],
    [],
  )

  return <DataTable columns={columns} dataQuery={{ data: DUMMY_CELLS_DATA }} isLoading={false} isServerSide={false} />
}

export default OnDemandPriceCellsTable
