import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

interface LicenseeUnderReviewProps {
  title?: string
}

const LicenseeUnderReview = ({ title = 'Under Review' }: LicenseeUnderReviewProps) => {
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
        size: 120,
      },
      {
        accessorKey: 'version',
        header: 'Version',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 80,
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
        size: 140,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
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
        cell: () => <Icons.InfoIcon className='text-gray-500 size-5' />,
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title={title}
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default LicenseeUnderReview

const DUMMY_LOG_DATA = [
  {
    id: 1,
    approval: 'Lulu Meutia',
    version: 'V.02',
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    notes: 'Final Agreement',
    status: 'Under Review',
  },
  {
    id: 2,
    approval: 'Lulu Meutia',
    version: 'V.01',
    documentName: 'KTP Eliisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Approval Document',
    notes: 'Update document',
    status: 'Under Review',
  },
]
