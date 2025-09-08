import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import AccountTypeForm from './accountTypeForm'
import LicenseeControlLog from '../licenseeControlLog'

const DUMMY_DATA = {
  id: 1,
  account_type_name: 'Account Type 1',
  account_type_status: true,
}

const AccountTypeDetail = () => {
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
            Edit Account Type
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Account Type'
            description='The account type will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Account Type
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='Account Type Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <AccountTypeForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && <LicenseeControlLog title='Account Type Log' />}
    </div>
  )
}

export default AccountTypeDetail
