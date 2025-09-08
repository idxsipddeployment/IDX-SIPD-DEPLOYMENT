import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Button } from '@/components/ui/button/button'
import { ColumnDef } from '@tanstack/react-table'
import UserForm from '@/components/features/setting/user/userForm'
import { useState } from 'react'
import { DUMMY_USER } from '@/components/features/setting/user/userDetail'

const DELEGATE_LOG = [
  {
    id: 1,
    user: 'Dimas Adhikhoro',
    delegate: 'Ananda Budi',
    date: '09 August 2024',
    time: '12:40:28',
  },
]

const columns: ColumnDef<any>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />,
    size: 60,
  },
  {
    accessorKey: 'user',
    header: 'Users',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 180,
  },
  {
    accessorKey: 'delegate',
    header: 'Delegate',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 180,
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: (info) => {
      const row = info.row.original
      return (
        <div>
          <Cell.Text value={row.date} />
          <Cell.Text value={row.time} className='text-xs text-gray-500' />
        </div>
      )
    },
    size: 160,
  },
]

const Page = () => {
  const [isEdit, setIsEdit] = useState(false)

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='User Details'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        actionButtons={
          <div className='flex gap-2'>
            {!isEdit && (
              <Button className='btn-outline-greyscale btn-sm' icon='edit' onClick={() => setIsEdit(true)}>
                Edit Profile
              </Button>
            )}
            <Button className='btn-brand btn-sm flex' href='/profile/delegate'>
              <div className='flex items-center gap-1'>
                <Icons.Bookmark2 />
                Delegation
              </div>
            </Button>
          </div>
        }
      >
        <UserForm
          initialValues={DUMMY_USER}
          isEdit={isEdit}
          onSave={() => setIsEdit(false)}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          isProfile
        />
      </DetailCard>
      <TableCard
        title='Delegate Log'
        columns={columns}
        data={{ data: DELEGATE_LOG }}
        isLoading={false}
        isServerSide={false}
        canSearch={false}
        canFilter={false}
        canExport={false}
        canImport={false}
        withPagination={true}
      />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
