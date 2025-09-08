import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const LicenseeControlLog = ({ title }: { title: string }) => {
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
        accessorKey: 'user',
        header: 'Users',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 300,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
    ],
    [],
  )

  return (
    <TableCard
      title={title}
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_COMPANY_TYPE_LOG }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
    />
  )
}

export default LicenseeControlLog

const DUMMY_COMPANY_TYPE_LOG = [
  {
    id: 1,
    user: 'Dimas Arhikoro',
    log: 'Update Company Type - Status Active',
    userLevel: '1',
    date: '09 August 2024 12:45:28',
  },
  {
    id: 2,
    user: 'Dimas Arhikoro',
    log: 'Update Company Type - Licensee Type Name',
    userLevel: '1',
    date: '09 August 2024 12:45:28',
  },
  {
    id: 3,
    user: 'Dimas Arhikoro',
    log: 'Update Company Type - Licensee Type Name',
    userLevel: '1',
    date: '09 August 2024 12:45:28',
  },
  {
    id: 4,
    user: 'Dimas Arhikoro',
    log: 'Update Company Type - Status Deactivate',
    userLevel: '1',
    date: '09 August 2024 12:45:28',
  },
]
