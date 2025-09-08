import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useMemo, useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import ConstitutiveCLASForm from './constitutiveCLASForm'

const DUMMY_DATA = {
  id: 1,
  licensee_domicile: 'Licensee Domicile 1',
  constitutive_document_status: true,
  send_to_clas: true,
}

const ConstitutiveCLASDetail = () => {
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
            Edit Constitutive CLAS
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Constitutive CLAS'
            description='The constitutive CLAS will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Constitutive CLAS
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='Constitutive Document Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <ConstitutiveCLASForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
    </div>
  )
}

export default ConstitutiveCLASDetail
