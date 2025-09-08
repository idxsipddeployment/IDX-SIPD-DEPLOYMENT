import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useRef } from 'react'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'

// --- Types ---
interface UserEmailData {
  id: number
  companyName: string
  picName: string
  picRole: string
  picEmail: string
}

// --- Dummy Data ---
const DUMMY_USER_EMAIL_DATA: UserEmailData[] = [
  {
    id: 1,
    companyName: 'PT Bank Central Asia TBK',
    picName: 'Alfonso Stanton-Kiehn',
    picRole: 'Main PIC',
    picEmail: 'Alfonso_Stanton-Kiehn@hotmail.com',
  },
  {
    id: 2,
    companyName: 'Stark Enterprise Pte Ltd',
    picName: 'Tracy Klein',
    picRole: 'Main PIC',
    picEmail: 'Tracy23@yahoo.com',
  },
  {
    id: 3,
    companyName: 'PT Bank Central Asia TBK',
    picName: 'Jan Schmeler',
    picRole: 'Main PIC',
    picEmail: 'Jan30@yahoo.com',
  },
  // ... more dummy data as needed ...
]

// --- Component ---
const UserEmailDatabaseTable = () => {
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()

  // --- Columns ---
  const columns: ColumnDef<UserEmailData>[] = [
    {
      id: 'select',
      header: ({ table }: { table: any }) => {
        tableRef.current = table
        return (
          <Cell.Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: onAllRowsSelectionChange(table),
            }}
          />
        )
      },
      cell: ({ row }: any) => (
        <div className='px-1'>
          <Cell.Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: onRowSelectionChange(row),
            }}
          />
        </div>
      ),
      size: 50,
    },
    {
      accessorKey: 'id',
      header: 'No.',
      cell: ({ row }) => <Cell.Text value={row.index + 1} />,
      size: 60,
    },
    {
      accessorKey: 'companyName',
      header: 'Company Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 200,
    },
    {
      accessorKey: 'picName',
      header: 'PIC Name',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 180,
    },
    {
      accessorKey: 'picRole',
      header: 'PIC Role',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 120,
    },
    {
      accessorKey: 'picEmail',
      header: 'PIC Email',
      cell: (info) => <Cell.Text value={info.getValue() as string} />,
      size: 220,
    },
    {
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <Link href={`/record/user-email-database/${row.original.id}`}>
          <Icons.InfoIcon className='text-gray-500 size-5' />
          <span className='sr-only'>View Details</span>
        </Link>
      ),
      size: 80,
    },
  ]

  return (
    <TableCard
      title='User Email Database'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_USER_EMAIL_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      canFilter={true}
      canSearch={true}
      actionButtons={
        <div className='flex gap-3'>
          <Button
            className='btn-brand btn-sm'
            icon={<Icons.Plus className='w-4 h-4' />}
            iconPosition='left'
            href='/record/user-email-database/add-user-email-database'
          >
            Add New User Email
          </Button>
        </div>
      }
      sideButtons={
        selectedRows.length > 0 && (
          <Button
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.ClipboardList className='w-4 h-4' />}
            iconPosition='left'
            onClick={() => {}}
          >
            Copy Email
          </Button>
        )
      }
    />
  )
}

export default UserEmailDatabaseTable
