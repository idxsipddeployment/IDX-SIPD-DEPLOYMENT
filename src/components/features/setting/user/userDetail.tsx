import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import UserForm from './userForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import UserLogTable from './userLogTable'

export const DUMMY_USER = {
  id: 1,
  name: 'Alfonso Stanton-Kiehn',
  email: 'Alfonso_Stanton-Kiehn@hotmail.com',
  role: 'Company Admin',
  userLevel: 1,
  division: 'LDT',
  title: 'Staff',
  image: 'http://localhost:3000/dummy_profile_picture.svg',
  isActive: true,
}

const UserDetail = ({
  onEdit,
  onChangePassword,
  onDelete,
}: {
  onEdit?: () => void
  onChangePassword?: () => void
  onDelete?: () => void
}) => {
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit User
          </Button>
          <Button icon='edit' className='btn-outline-greyscale btn-sm whitespace-nowrap' onClick={onChangePassword}>
            Change Password
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={onDelete || (() => {})}
            disabled={false}
            title='Delete User'
            description='This user data will permanently delete, action cannot be undone. Are you sure you want to proceed with this action?'
            className='btn-brand btn-sm whitespace-nowrap'
          >
            Delete User
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='User Details'
        icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
        actionButtons={actionButtons}
      >
        <UserForm
          initialValues={DUMMY_USER}
          isEdit={isEdit}
          onSave={() => setIsEdit(false)}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
        />
      </DetailCard>

      {!isEdit && <UserLogTable />}
    </div>
  )
}

export default UserDetail
