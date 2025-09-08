import { useMemo } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ADDRESS_LOG_RECORDS } from '@/CONSTANT/DATA/ADDRESS'
import { Icons } from '@/components/ui/icons'

export const AddressLog = () => {
  const addressLogColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'users',
        header: 'Users',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <Cell.Text value={record.date} />
              <Cell.Text value={record.time} className='text-xs text-greyscale-6' />
            </div>
          )
        },
      },
    ],
    [],
  )

  return (
    <TableCard
      title=''
      columns={addressLogColumns}
      data={{ data: ADDRESS_LOG_RECORDS }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
      withPagination={true}
      infoComponent={
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Address Log</div>
          </div>
        </div>
      }
    />
  )
}
