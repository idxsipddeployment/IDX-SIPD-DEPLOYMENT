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
        accessorKey: 'approval',
        header: 'Approval',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'version',
        header: 'Version',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'licenseeDomicile',
        header: 'Licensee Domicile',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        accessorKey: 'document',
        header: 'Document',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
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
          <Button
            className='btn-icon btn-sm'
            icon={<Icons.InfoIcon className='text-gray-500 size-5' />}
            href={`#`}
            aria-label='View Details'
          />
        ),
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Under Review'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_UOC_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
    />
  )
}

export default AccountTypeTable

const DUMMY_UOC_DATA = [
  {
    id: 1,
    approval: 'Lulu Meutia',
    version: 'V.02',
    licenseeDomicile: 'Local',
    document: 'Constitutive Document',
    notes: 'Add New',
    status: 'Under Review',
  },
  {
    id: 2,
    approval: 'Lulu Meutia',
    version: 'V.01',
    licenseeDomicile: 'Foreign',
    document: 'Constitutive Document',
    notes: 'Add New',
    status: 'Under Review',
  },
]
