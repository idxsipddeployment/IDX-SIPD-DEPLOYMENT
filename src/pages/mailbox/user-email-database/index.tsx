import { useMemo, useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import Dashboard from '@/components/ui/layout/dashboard'
import { Icons } from '@/components/ui/icons'
import TableSection from '@/components/ui/dashboard/TableSection'
import Cell from '@/components/ui/table/cells'
import Link from 'next/link'

interface UserEmailData {
  id: number
  name: string
  email: string
}

const DUMMY_USER_EMAIL_DATA = [
  {
    id: 1,
    name: 'Alfonso Stanton-...',
    email: 'Alfonso_Stanton-Kiehn@hotmail.com',
  },
  {
    id: 2,
    name: 'Tracy Klein',
    email: 'Tracy23@yahoo.com',
  },
  {
    id: 3,
    name: 'Jan Schmeler',
    email: 'Jan30@yahoo.com',
  },
  {
    id: 4,
    name: 'Charles Howe',
    email: 'Charles_Howe@hotmail.com',
  },
  {
    id: 5,
    name: 'Reginald Sporer',
    email: 'Reginald_Sporer54@gmail.com',
  },
  {
    id: 6,
    name: 'Wendell Von',
    email: 'Wendell_Von@hotmail.com',
  },
  {
    id: 7,
    name: 'Stella Boehm',
    email: 'Stella27@yahoo.com',
  },
  {
    id: 8,
    name: 'Jeanette Hessel',
    email: 'Jeanette.Hessel@yahoo.com',
  },
  {
    id: 9,
    name: 'Traci Schulist',
    email: 'Traci67@hotmail.com',
  },
  {
    id: 10,
    name: 'Ray Satterfield',
    email: 'Ray_Satterfield@yahoo.com',
  },
  {
    id: 11,
    name: 'Terry Mayer',
    email: 'Terry_Mayer@hotmail.com',
  },
  {
    id: 12,
    name: 'Kristina Schoen',
    email: 'Kristina20@yahoo.com',
  },
]

const Page = () => {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const columns = useMemo<ColumnDef<UserEmailData>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 80,
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 300,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/mailbox/user-email-database/${row.original.id}`}>
            <button className='p-1 hover:bg-gray-100 rounded'>
              <Icons.InfoIcon className='text-gray-500 size-5' />
              <span className='sr-only'>View Details</span>
            </button>
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  const filterOptions = [
    { label: 'All Users', value: 'all' },
    { label: 'Gmail Users', value: 'gmail' },
    { label: 'Yahoo Users', value: 'yahoo' },
    { label: 'Hotmail Users', value: 'hotmail' },
  ]

  const handleImport = (file: File) => {
    // Handle the imported file here
    console.log('Processing imported file:', file.name)
    // You can add your file processing logic here
  }

  return (
    <div className='flex flex-col gap-6'>
      <TableSection
        title='User Email Database'
        icon={<Icons.MailIcon className='text-brand size-6' />}
        searchPlaceholder='Search Name or Email...'
        enableSelection={false}
        data={DUMMY_USER_EMAIL_DATA}
        columns={columns}
        showSendInvoice={false}
        showAddNew={true}
        addNewLabel='Add New User Email'
        addNewLink='/mailbox/user-email-database/add'
        showImport={true}
        showExport={true}
        filterOptions={filterOptions}
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        onImport={handleImport}
      />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
