import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import TermsConditionsForm from './termsConditionsForm'

const DUMMY_DATA = {
  name: 'Terms of Use IDX Market Data Log',
  status: true,
  file: { name: 'Terms of Use IDX Market Data Log.pdf' },
}

const TermsConditionsDetail = () => {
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
            Edit Terms & Conditions
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Terms & Conditions'
            description='This action cannot be recovered. Continue?'
          >
            Delete Terms & Conditions
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Terms & Conditions Details'
      icon={<Icons.FileClip className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <TermsConditionsForm
        initialValues={DUMMY_DATA}
        isEdit={isEdit}
        onSave={() => setIsEdit(false)}
        onCancel={() => setIsEdit(false)}
      />
    </DetailCard>
  )
}

export default TermsConditionsDetail
