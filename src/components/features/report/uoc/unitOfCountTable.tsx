import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

interface InquryLogProps {
  title?: string
}

const InquryLog = ({ title = 'Unit of Count' }: InquryLogProps) => {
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
        accessorKey: 'marketCategory',
        header: 'Market Category',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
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
        accessorKey: 'inputDate',
        header: 'Input Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.inputDate} />
            <Cell.Text value={row.original.inputTime} className='text-xs text-gray-500' />
          </div>
        ),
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
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/report/unit-of-count/${row.original.id}`}>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title={title}
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_UOC_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
    />
  )
}

export default InquryLog

const DUMMY_UOC_DATA = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
    action: '',
  },
  {
    id: 2,
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
    action: '',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Under Review',
    action: '',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Under Review',
    action: '',
  },
  {
    id: 5,
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Public Display Board',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
    action: '',
  },
  {
    id: 6,
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Under Review',
    action: '',
  },
  {
    id: 7,
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
    action: '',
  },
  {
    id: 8,
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Under Review',
    action: '',
  },
  {
    id: 9,
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
    action: '',
  },
  {
    id: 10,
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Under Review',
    action: '',
  },
  {
    id: 11,
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
    action: '',
  },
  {
    id: 12,
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: 'IDR 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Under Review',
    action: '',
  },
]
