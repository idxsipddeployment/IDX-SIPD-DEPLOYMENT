import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

interface ReportHistoryLogProps {
  title?: string
}

const ReportHistoryLog = ({ title = 'History Log' }: ReportHistoryLogProps) => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'billingPeriod',
        header: 'Billing Period',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'user',
        header: 'User',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 80,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.date} />
            <Cell.Text value={row.original.time} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 120,
      },
    ],
    [],
  )

  return (
    <TableCard
      title={title}
      icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default ReportHistoryLog

const DUMMY_LOG_DATA = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia',
    type: 'UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 2,
    licenseeName: 'Stark Enterprise P...',
    type: 'UoC SID',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia',
    type: 'UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise P...',
    type: 'UoC SID',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 5,
    licenseeName: 'PT Bank Central Asia',
    type: 'UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 6,
    licenseeName: 'Stark Enterprise P...',
    type: 'UoC SID',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 7,
    licenseeName: 'PT Bank Central Asia',
    type: 'UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 8,
    licenseeName: 'Stark Enterprise P...',
    type: 'UoC SID',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 9,
    licenseeName: 'PT Bank Central Asia',
    type: 'UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 10,
    licenseeName: 'Stark Enterprise P...',
    type: 'UoC SID',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 11,
    licenseeName: 'PT Bank Central Asia',
    type: 'UoC',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 12,
    licenseeName: 'Stark Enterprise P...',
    type: 'UoC SID',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]
