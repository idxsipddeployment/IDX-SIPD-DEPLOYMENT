import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { PortalBillingLog, PORTAL_BILLING_LOGS } from '@/CONSTANT/DATA/PORTAL_BILLING'

interface InvoiceLogTableProps {
  data?: PortalBillingLog[]
}

const InvoiceLogTable = ({ data = PORTAL_BILLING_LOGS }: InvoiceLogTableProps) => {
  const columns = useMemo<ColumnDef<PortalBillingLog, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'user',
        header: 'User',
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
      title='Invoice Log'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={true}
      searchPlaceholder='Search Product Data'
      withPagination={true}
    />
  )
}

export default InvoiceLogTable
