import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import AddUserEmailForm from './addUserEmailForm'

const DUMMY_DATA = {
  id: 1,
  companyName: 'PT. BCA',
  picName: 'Dimas Adhikoro',
  picRole: 'Sales Manager',
  picEmail: 'dimas@bca.co.id',
}

const UserEmailDatabaseDetail = () => {
  const router = useRouter()
  const { id } = router.query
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
            Edit User Email
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete User Email'
            description='The user email database will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Email
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='User Email Details'
      icon={<Icons.FolderIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <AddUserEmailForm
        onSave={() => {}}
        onCancel={() => setIsEdit(false)}
        isLoading={false}
        isSubmitting={false}
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
      />
    </DetailCard>
  )
}

export default UserEmailDatabaseDetail
