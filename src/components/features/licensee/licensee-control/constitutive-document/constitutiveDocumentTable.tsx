import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const AccountTypeTable = () => {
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
        accessorKey: 'licenseeDomicile',
        header: 'Licensee Domicile',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.createdDate} />
            <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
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
          <Link href={`/licensee/control/constitutive-document/${row.original.id}`}>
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
      title='Constitutive Document'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_UOC_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      actionButtons={
        <div className='flex gap-3'>
          <Button className='btn-brand btn-sm' icon='plus' href='/licensee/control/constitutive-document/add'>
            Add New Constitutive Document
          </Button>
        </div>
      }
    />
  )
}

export default AccountTypeTable

const DUMMY_UOC_DATA = [
  {
    id: 1,
    licenseeDomicile: 'Local',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 2,
    licenseeDomicile: 'Foreign',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
]
