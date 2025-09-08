import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const LicenseeDocumentTable = () => {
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
        accessorKey: 'documentName',
        header: 'Document Name',
        cell: (info) => (
          <span className='flex items-center gap-2'>
            <Icons.Paperclip className='w-4 h-4 text-brand' />
            <Cell.Text value={info.getValue() as string} />
          </span>
        ),
        enableSorting: true,
        size: 180,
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
        size: 160,
      },
      {
        accessorKey: 'folder',
        header: 'Folder',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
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
          <Link href={`/licensee/document/${row.original.id}`}>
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
      title='All Document'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_UOC_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      actionButtons={
        <div className='flex gap-3'>
          <Button className='btn-brand btn-sm' icon='plus' href='/licensee/document/add-document'>
            Add New Document
          </Button>
        </div>
      }
    />
  )
}

export default LicenseeDocumentTable

const DUMMY_UOC_DATA = [
  {
    id: 1,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Approved',
  },
  {
    id: 2,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Approval Document',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Under Review',
  },
  {
    id: 3,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 4,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Agreement',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Reject',
  },
  {
    id: 5,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 6,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Approval Document',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Reject',
  },
  {
    id: 7,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Approval Document',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 8,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Agreement',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Reject',
  },
  {
    id: 9,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Approval Document',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 10,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Approval Document',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Reject',
  },
  {
    id: 11,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Approval Document',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 12,
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Approval Document',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Reject',
  },
]
