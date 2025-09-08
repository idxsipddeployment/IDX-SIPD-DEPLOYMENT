import { useRouter } from 'next/router'
import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import {
  AFFILIATE_COMPANY_RECORDS,
  SUBSCRIPTION_BILLING_RECORDS,
  SUBSCRIPTION_LOG_RECORDS,
} from '@/CONSTANT/DATA/SUBSCRIPTION'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

export const SubscriptionTables = () => {
  const router = useRouter()

  const affiliateColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'companyName',
        header: 'Company Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'companyAddress',
        header: 'Company Address',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'companyEmailContact',
        header: 'Company Email Contact',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'ownership',
        header: 'Ownership',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button onClick={() => {}} className='p-2 text-greyscale-6 hover:text-greyscale-9'>
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [],
  )

  const billingColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'invoiceNumber',
        header: 'Invoice Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <Cell.Text value={record.createdDate} />
              <Cell.Text value={record.createdTime} className='text-xs text-greyscale-6' />
            </div>
          )
        },
      },
      {
        accessorKey: 'dueDate',
        header: 'Due Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'invoiceFiles',
        header: 'Invoice Files',
        cell: ({ getValue }) => (
          <div className='flex items-center gap-2'>
            <Icons.FileClip className='w-4 h-4 text-brand' />
            <span className='text-brand underline cursor-pointer'>{getValue()}</span>
          </div>
        ),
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
          <Button onClick={() => {}} className='p-2 text-greyscale-6 hover:text-greyscale-9'>
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [],
  )

  const logColumns = useMemo<ColumnDef<any, any>[]>(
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
    <div className='space-y-6'>
      <TableCard
        title='Affiliate Company'
        columns={affiliateColumns}
        data={{ data: AFFILIATE_COMPANY_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={false}
        withPagination={true}
      />

      <TableCard
        title='Subscription Billing Log'
        columns={billingColumns}
        data={{ data: SUBSCRIPTION_BILLING_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={true}
        canSearch={true}
        searchPlaceholder='Search Billing'
        withPagination={true}
      />

      <TableCard
        title='Subscription Log'
        columns={logColumns}
        data={{ data: SUBSCRIPTION_LOG_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={false}
        withPagination={true}
      />
    </div>
  )
}
