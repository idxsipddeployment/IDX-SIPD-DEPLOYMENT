import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const DocumentInformationTable = () => {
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
        accessorKey: 'documentName',
        header: 'Document Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 240,
      },
      {
        accessorKey: 'documentType',
        header: 'Document Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'files',
        header: 'Files',
        cell: (info) => (
          <a href='#' className='flex items-center gap-1 text-brand underline'>
            <Icons.Paperclip className='inline size-4' />
            <span>{info.getValue() as string}</span>
          </a>
        ),
        enableSorting: false,
        size: 220,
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
        size: 140,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />, // Use Cell.Status for colored badge
        enableSorting: true,
        size: 100,
      },
      {
        id: 'action',
        header: 'Action',
        cell: () => (
          <div>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </div>
        ),
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Document Information'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_DOCUMENT_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      isAccordion
    />
  )
}

export default DocumentInformationTable

const DUMMY_DOCUMENT_DATA = [
  {
    id: 1,
    documentName: 'Terms of Use IDX Market Data Log',
    documentType: 'Constitutive Document',
    files: 'Terms of Use IDX Market Data Log...',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 2,
    documentName: 'Terms of Use IDX Market Data Log',
    documentType: 'Administration Document',
    files: 'Terms of Use IDX Market Data Log...',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactivate',
  },
]
