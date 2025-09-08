import { Button } from '@/components/ui/button/button'
import Export from '@/components/ui/button/export'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_SECURITY_DEPOSIT_DATA } from '@/CONSTANT/DATA/SECURITY_DEPOSIT'
import { SecurityDepositType } from '@/schemas/billing/security-deposit'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo, useState } from 'react'

interface SecurityDepositTableProps {
  showWithData?: boolean
}

const SecurityDepositTable = ({ showWithData = true }: SecurityDepositTableProps) => {
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>([])
  const [currentData, setCurrentData] = useState<SecurityDepositType[]>(showWithData ? DUMMY_SECURITY_DEPOSIT_DATA : [])

  const columns = useMemo<ColumnDef<SecurityDepositType>[]>(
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
        accessorKey: 'licenseeDomicile',
        header: 'Licensee Domicile',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'currentBalance',
        header: 'Current Balance',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'outstandingAmount',
        header: 'Outstanding Amount',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'requiredBalance',
        header: 'Required Balance',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'depositDate',
        header: 'Deposit Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.depositDate} />
            <Cell.Text value={row.original.depositTime} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 150,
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
          <Link href={`/billing/security-deposit/${row.original.id}`} className='w-min'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [selectedRowIds, currentData],
  )

  return (
    <TableCard
      title='Security Deposit'
      searchPlaceholder='Search Security Deposit'
      icon={<Icons.BillingIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: currentData }}
      isLoading={false}
      isServerSide={false}
      canImport={false}
    />
  )
}

export default SecurityDepositTable
