import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import Dashboard from '@/components/ui/layout/dashboard'

interface RoleData {
  id: number
  name: string
  description: string
  createdAt: string
  createdTime: string
}

const columns: ColumnDef<RoleData>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />,
    size: 60,
  },
  {
    accessorKey: 'name',
    header: 'Role Name',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 180,
  },
  {
    accessorKey: 'description',
    header: 'Description',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 320,
  },
  {
    accessorKey: 'createdAt',
    header: 'Created at',
    cell: ({ row }) => (
      <div className='flex flex-col'>
        <Cell.Text value={row.original.createdAt} />
        <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
      </div>
    ),
    size: 160,
  },
  {
    id: 'action',
    header: 'Action',
    cell: ({ row }) => (
      <Link href={`/setting/role/${row.original.id}`}>
        <Icons.InfoIcon className='text-gray-500 size-5' />
      </Link>
    ),
    size: 80,
  },
]

const DUMMY_ROLES: RoleData[] = [
  {
    id: 1,
    name: 'Super Admin',
    description: 'The Super Admin has the highest level of access and...',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 2,
    name: 'Company Admin',
    description: 'The Company Admin manages the daily operations of...',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 3,
    name: 'Sales Marketing',
    description: '.',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
]

const Page = () => {
  return (
    <TableCard
      title='Role Settings'
      icon={<Icons.FolderIcon className='text-brand' />}
      columns={columns}
      data={{ data: DUMMY_ROLES }}
      isLoading={false}
      isServerSide={false}
      canSearch={true}
      canFilter={true}
      canExport={false}
      canImport={false}
      withPagination={true}
      searchPlaceholder='Search name role..'
      actionButtons={
        <Button
          className='btn-brand btn-sm'
          icon={<Icons.Plus className='w-4 h-4' />}
          iconPosition='left'
          href='/setting/role/add-role'
        >
          Add Role
        </Button>
      }
    />
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
