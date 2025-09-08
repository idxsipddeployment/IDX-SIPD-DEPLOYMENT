import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const ApprovalRecordInformationTable = () => {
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
        accessorKey: 'approvalRequest',
        header: 'Approval Request',
        cell: (info) => <Cell.Text value={String(info.getValue() ?? '')} />,
        enableSorting: true,
        size: 400,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => (
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              info.getValue() === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}
          >
            {String(info.getValue() ?? '')}
          </span>
        ),
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'approvalDate',
        header: 'Approval Date',
        cell: (info) => <Cell.Text value={String(info.getValue() ?? '')} />,
        enableSorting: true,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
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
      title='Approval Request'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_APPROVAL_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      isAccordion
    />
  )
}

export default ApprovalRecordInformationTable

const DUMMY_APPROVAL_DATA = [
  {
    id: 1,
    approvalRequest: 'Show Stock Code BBCA on Website',
    status: 'Active',
    approvalDate: '09 August 2024\n12:40:28',
  },
  {
    id: 2,
    approvalRequest: 'Collaboration with Sri Kehati for creating new partnership',
    status: 'Deactivate',
    approvalDate: '09 August 2024\n12:40:28',
  },
]
