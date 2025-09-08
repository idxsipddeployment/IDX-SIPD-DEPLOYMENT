import { useMemo } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { UnitOfCountRecord, UNIT_OF_COUNT_RECORDS } from '@/CONSTANT/DATA/UNIT_OF_COUNT'

interface UnitOfCountDataTableProps {
  data?: UnitOfCountRecord[]
}

const UnitOfCountDataTable = ({ data = UNIT_OF_COUNT_RECORDS }: UnitOfCountDataTableProps) => {
  const router = useRouter()

  const columns = useMemo<ColumnDef<UnitOfCountRecord, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'marketCategory',
        header: 'Market Category',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'billingPeriod',
        header: 'Billing Period',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ getValue }) => {
          const value = getValue() as string
          return <Cell.Text value={value === '-' ? '-' : value} />
        },
      },
      {
        accessorKey: 'inputDate',
        header: 'Input Date',
        cell: ({ row }) => {
          const record = row.original
          if (!record.inputDate) {
            return <Cell.Text value='-' />
          }
          return (
            <div className='flex flex-col'>
              <Cell.Text value={record.inputDate} />
              <Cell.Text value={record.inputTime} className='text-xs text-greyscale-6' />
            </div>
          )
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/report/unit-of-count/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  return (
    <TableCard
      title='Unit of Count'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Unit of Count'
      infoComponent={
        <div className='mb-6 flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg'>
          <div className='flex items-center gap-3'>
            <Icons.Info className='w-5 h-5 text-red-600' />
            <div>
              <div className='plabs-title-medium-14 text-red-800'>Please Report Your Unit of Count</div>
              <div className='plabs-body-regular-14 text-red-700'>You need to report your April Unit of Count</div>
            </div>
          </div>
          <Button onClick={() => router.push('/portal/report/unit-of-count/submit')} className='btn-brand btn-sm'>
            Fill April UoC
          </Button>
        </div>
      }
    />
  )
}

export default UnitOfCountDataTable
