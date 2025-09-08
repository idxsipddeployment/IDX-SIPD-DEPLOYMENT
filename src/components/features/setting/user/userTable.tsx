import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const DUMMY_USER_DATA = [
  {
    id: 1,
    name: 'Alfonso Stanton-Kiehn',
    email: 'Alfonso_Stanton-Kiehn@hotmail.com',
    role: 'Company Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 2,
    name: 'Tracy Klein',
    email: 'Tracy23@yahoo.com',
    role: 'Company Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 3,
    name: 'Jan Schmeier',
    email: 'Jan30@yahoo.com',
    role: 'Company Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 4,
    name: 'Charles Howe',
    email: 'Charles_Howe@hotmail.com',
    role: 'Sales Marketing',
    userLevel: 1,
    status: 'Inactive',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 5,
    name: 'Reginald Sporer',
    email: 'Reginald_Sporer54@gmail.com',
    role: 'Company Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 6,
    name: 'Wendell Von',
    email: 'Wendell_Von@hotmail.com',
    role: 'Super Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 7,
    name: 'Stella Boehm',
    email: 'Stella27@yahoo.com',
    role: 'Sales Marketing',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 8,
    name: 'Jeanette Hessel',
    email: 'Jeanette.Hessel@gmail.com',
    role: 'Sales Marketing',
    userLevel: 1,
    status: 'Inactive',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 9,
    name: 'Traci Schulist',
    email: 'Traci67@hotmail.com',
    role: 'Super Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 10,
    name: 'Ray Satterfield',
    email: 'Ray_Satterfield@gmail.com',
    role: 'Company Admin',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 11,
    name: 'Terry Mayer',
    email: 'Terry_Mayer@hotmail.com',
    role: 'Sales Marketing',
    userLevel: 1,
    status: 'Active',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
  {
    id: 12,
    name: 'Kristina Schoen',
    email: 'Kristina20@yahoo.com',
    role: 'Sales Marketing',
    userLevel: 1,
    status: 'Inactive',
    createdAt: '09 August 2024',
    createdTime: '12:40:28',
  },
]

const UserTable = () => {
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
        accessorKey: 'name',
        header: 'Name',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'role',
        header: 'Role',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 140,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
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
        enableSorting: true,
        size: 160,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            className='p-1'
            icon={<Icons.InfoIcon className='text-gray-500 size-5' />}
            href={`/setting/user/${row.original.id}`}
          />
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='User Settings'
      searchPlaceholder='Search name or email...'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_USER_DATA }}
      isLoading={false}
      isServerSide={false}
      canImport={false}
      actionButtons={
        <div className='flex gap-2'>
          <Button
            className='btn-brand btn-sm'
            icon={<Icons.Plus className='w-4 h-4' />}
            iconPosition='left'
            href='/setting/user/add-user'
          >
            Add User
          </Button>
        </div>
      }
    />
  )
}

export default UserTable
