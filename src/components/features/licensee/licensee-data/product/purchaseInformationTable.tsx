import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const PurchaseInformationTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 260,
      },
      {
        accessorKey: 'productType',
        header: 'Product Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'idrPrice',
        header: 'IDR Price',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 140,
      },
      {
        accessorKey: 'usdPrice',
        header: 'USD Price',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'purchaseDate',
        header: 'Purchase Date',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <div>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </div>
        ),
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Purchase Information'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_PURCHASE_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      isAccordion
    />
  )
}

export default PurchaseInformationTable

const DUMMY_PURCHASE_DATA = [
  {
    id: 1,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    productType: 'Historical',
    idrPrice: '1,956,830.00',
    usdPrice: '2.00',
    purchaseDate: '09 August 2024\n12:40:28',
  },
  {
    id: 2,
    productName: 'IDX Derivative EoD',
    productType: 'On Demand',
    idrPrice: '25,000,000.00',
    usdPrice: '1.500',
    purchaseDate: '09 August 2024\n12:40:28',
  },
]
