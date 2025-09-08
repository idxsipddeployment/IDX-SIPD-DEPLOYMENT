import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import Dashboard from '@/components/ui/layout/dashboard'
import RoleForm from '@/components/features/setting/role/roleForm'

const DUMMY_ROLE = {
  name: 'Company Admin',
  userLevel: 2,
  description:
    'The Company Admin manages the daily operations of the company within the system. They oversee users, control access permissions, and ensure smooth workflow execution.',
  permissions: [
    { module: 'dashboard_analysis', create: false, read: true, update: false, delete: false },
    { module: 'mailbox_broadcast', create: true, read: true, update: true, delete: true },
    { module: 'mailbox_mail', create: true, read: false, update: false, delete: true },
    { module: 'licensee_data', create: true, read: true, update: false, delete: false },
    { module: 'licensee_control', create: true, read: false, update: false, delete: false },
    { module: 'licensee_document', create: true, read: false, update: false, delete: false },
    { module: 'report', create: true, read: true, update: false, delete: false },
    { module: 'approval_product', create: false, read: true, update: false, delete: false },
    { module: 'approval_billing', create: true, read: true, update: true, delete: true },
    { module: 'settings_role', create: false, read: false, update: false, delete: false },
    { module: 'settings_users', create: true, read: true, update: false, delete: true },
  ],
}

const DUMMY_LOGS = [
  {
    id: 1,
    user: 'Dimas Adhikhoro',
    log: 'Activate a module permission for Create - settings.masterdata',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]

const logColumns = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }: { row: any }) => <Cell.Text value={row.index + 1} />,
    size: 60,
  },
  {
    accessorKey: 'user',
    header: 'Users',
    cell: (info: any) => <Cell.Text value={info.getValue()} />,
    size: 180,
  },
  {
    accessorKey: 'log',
    header: 'Log',
    cell: (info: any) => <Cell.Text value={info.getValue()} />,
    size: 320,
  },
  {
    accessorKey: 'userLevel',
    header: 'User Level',
    cell: (info: any) => <Cell.Text value={info.getValue()} />,
    size: 100,
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }: { row: any }) => (
      <div>
        <Cell.Text value={row.original.date} />
        <Cell.Text value={row.original.time} className='text-xs text-gray-500' />
      </div>
    ),
    size: 160,
  },
]

const Page = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [permissions, setPermissions] = useState(DUMMY_ROLE.permissions)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Role
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Role'
            description='The role will be permanently deleted. This action cannot be recovered. Continue?'
            className='btn-brand btn-sm whitespace-nowrap'
          >
            Delete Role
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard title='Role Details' icon={<Icons.FolderIcon className='text-brand' />} actionButtons={actionButtons}>
        <RoleForm
          initialValues={{
            name: DUMMY_ROLE.name,
            userLevel: DUMMY_ROLE.userLevel,
            description: DUMMY_ROLE.description,
          }}
          permissions={permissions}
          setPermissions={setPermissions}
          onSave={() => setIsEdit(false)}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && (
        <TableCard
          title='Log'
          columns={logColumns}
          data={{ data: DUMMY_LOGS }}
          isLoading={false}
          isServerSide={false}
          canSearch={false}
          canFilter={false}
          canExport={false}
          canImport={false}
          withPagination={true}
        />
      )}
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
