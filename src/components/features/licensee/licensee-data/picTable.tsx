import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const LicenseeDataTable = () => {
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
        accessorKey: 'picName',
        header: 'PIC Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'picPosition',
        header: 'PIC Position',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'picType',
        header: 'PIC Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'mobileNumber',
        header: 'Mobile Number',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 140,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee/data/${row.original.id}/pic/${row.original.id}`}>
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
      title='Person in Charge'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_PIC_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      isAccordion
    />
  )
}

export default LicenseeDataTable

const DUMMY_PIC_DATA = [
  {
    id: 1,
    picName: 'Elly Natalia',
    picPosition: '-',
    picType: 'Main PIC (Coordinator)',
    email: 'elly@bca.co.id',
    mobileNumber: '081248120123',
  },
  {
    id: 2,
    picName: 'Henry Karli',
    picPosition: '-',
    picType: 'Billing',
    email: 'henry@bca.co.id',
    mobileNumber: '081248120123',
  },
]
