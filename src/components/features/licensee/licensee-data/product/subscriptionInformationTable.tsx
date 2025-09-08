import { Button } from '@/components/ui/button/button'
import { FormItem } from '@/components/ui/form/form'
import { FormPassive, FormPassiveItem } from '@/components/ui/form/passive'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const SubscriptionInformationTable = () => {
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
        accessorKey: 'licenseeCode',
        header: 'Licensee Code',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'productClassification',
        header: 'Product Classification',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'product',
        header: 'Product',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        accessorKey: 'connectionType',
        header: 'Connection Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'subscriptionConnection',
        header: 'Subscription Connection',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'subscriptionDate',
        header: 'Subscription Date',
        cell: (info) => <Cell.Text value={info.getValue() as string} />, // already formatted
        enableSorting: true,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee/data/${row.original.id}/subscription/${row.original.id}`}>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Subscription Information'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_SUBSCRIPTION_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      isAccordion
      infoComponent={
        <div className='flex flex-col gap-4'>
          <FormPassive label='Security Deposit'>
            <FormPassiveItem>
              <div className='flex items-center justify-between'>
                <div>IDR</div>
                <div>16.500.000</div>
              </div>
            </FormPassiveItem>
          </FormPassive>
          <FormPassive label='Remaining Security Depost'>
            <FormPassiveItem>
              <div className='flex items-center justify-between'>
                <div>IDR</div>
                <div>0</div>
              </div>
            </FormPassiveItem>
          </FormPassive>
        </div>
      }
    />
  )
}

export default SubscriptionInformationTable

const DUMMY_SUBSCRIPTION_DATA = [
  {
    id: 1,
    licenseeCode: 'VL0234',
    productClassification: 'IDX Market Data',
    product: 'IDX Equity EoD',
    connectionType: 'Direct',
    subscriptionConnection: 'Main',
    status: 'Active',
    subscriptionDate: '09 August 2024\n12:40:28',
  },
  {
    id: 2,
    licenseeCode: 'VL0234',
    productClassification: 'IDX Index License',
    product: 'IDX Equity EoD',
    connectionType: 'Direct',
    subscriptionConnection: 'Additional',
    status: 'Deactivate',
    subscriptionDate: '09 August 2024\n12:40:28',
  },
]
