import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { useMemo } from 'react'
import Link from 'next/link'

const DUMMY_MANUAL_LICENSEE_DATA = [
  {
    id: 1,
    manualName: 'How to Add a New Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 2,
    manualName: 'How to Assign Product Licenses',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 3,
    manualName: 'How to Configure License Agreement Terms',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 4,
    manualName: 'How to Issue and Distribute License Keys',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 5,
    manualName: 'How to Renew a License',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 6,
    manualName: 'How to Revoke or Suspend a License',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 7,
    manualName: 'How to Track License Usage',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 8,
    manualName: 'How to Generate License Reports',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 9,
    manualName: 'How to Import Bulk Licensee Data',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 10,
    manualName: 'How to Export Licensee Information',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactivate',
  },
  {
    id: 11,
    manualName: 'How to Automate Renewal Reminders',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: 12,
    manualName: 'How to Manage Licensee Support Tickets',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
]

const ManualLicenseeTable = () => {
  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }: any) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'manualName',
        header: 'Manual Name',
        cell: (info: any) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }: any) => (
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
        cell: (info: any) => <Cell.Status value={info.getValue()} />,
        enableSorting: true,
        size: 100,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }: any) => (
          <Link href={`/guide-and-help/manual-book/manual-licensee/${row.original.id}`}>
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
      title='Licensee Manual Book List'
      searchPlaceholder='Search Manual Licensee'
      icon={<Icons.Bookmark2 className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_MANUAL_LICENSEE_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      actionButtons={
        <Button
          className='btn-brand btn-sm'
          icon={<Icons.Plus className='w-4 h-4' />}
          iconPosition='left'
          href='/guide-and-help/manual-book/manual-licensee/add-manual-licensee'
        >
          Add Manual Licensee
        </Button>
      }
    />
  )
}

export default ManualLicenseeTable
