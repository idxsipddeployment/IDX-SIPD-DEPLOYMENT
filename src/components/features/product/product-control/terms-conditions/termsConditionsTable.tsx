import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DUMMY_TERMS_CONDITIONS_DATA } from '@/CONSTANT/DATA/PRODUCT_CONTROL'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

interface TermsConditionsData {
  id: number
  usagePurposeName: string
  files: string
  createdDate: string
  createdTime: string
  status: string
}

const TermsConditionsTable = () => {
  const columns = useMemo<ColumnDef<TermsConditionsData>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'usagePurposeName',
        header: 'Terms & Conditions Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'files',
        header: 'Files',
        cell: (info) => (
          <div className='flex items-center gap-2'>
            <Icons.FileClip className='w-5 h-5 text-blue-500' />
            <Cell.Text value={info.getValue() as string} />
          </div>
        ),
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
        size: 100,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/product/product-control/terms-conditions/${row.original.id}`} className='w-min h-min'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Terms & Conditions'
      searchPlaceholder='Search Terms & Conditions'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_TERMS_CONDITIONS_DATA }}
      isLoading={false}
      isServerSide={false}
      actionButtons={
        <Button
          className='btn-brand btn-sm'
          icon={<Icons.Plus className='w-4 h-4' />}
          iconPosition='left'
          href='/product/product-control/terms-conditions/add-terms-conditions'
        >
          Add New Terms & Conditions
        </Button>
      }
    />
  )
}

export default TermsConditionsTable
