import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const CompanyTypeTable = () => {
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
        accessorKey: 'companyType',
        header: 'Company Type',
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
        size: 160,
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
          <Link href={`/licensee/control/company-type/${row.original.id}`}>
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
      title='Company Type'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: COMPANY_TYPE_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      actionButtons={
        <div className='flex gap-3'>
          <Button className='btn-brand btn-sm' icon='plus' href='/licensee/control/company-type/add'>
            Add New Company Type
          </Button>
        </div>
      }
    />
  )
}

export default CompanyTypeTable

const COMPANY_TYPE_DATA = [
  {
    id: 1,
    companyType: 'Data Vendor',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 2,
    companyType: 'Partner',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
  {
    id: 3,
    companyType: 'Exchange Member',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
]
