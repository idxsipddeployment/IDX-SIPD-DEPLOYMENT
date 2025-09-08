import { useMemo } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ALL_DOCUMENT_RECORDS } from '@/CONSTANT/DATA/DOCUMENT'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { useRouter } from 'next/router'

export const AllDocument = () => {
  const router = useRouter()
  const allDocumentColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'documentName',
        header: 'Document Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'folder',
        header: 'Folder',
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
        accessorKey: 'clmsStatus',
        header: 'CLAS Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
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
          <Button
            onClick={() => {
              router.push(`/portal/profile/document/${row.original.id}`)
            }}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [],
  )

  return (
    <TableCard
      title='All Document'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={allDocumentColumns}
      data={{ data: ALL_DOCUMENT_RECORDS }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Document'
      withPagination={true}
    />
  )
}
