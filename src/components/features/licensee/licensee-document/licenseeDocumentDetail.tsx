import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import LicenseeDocumentForm from './licenseeDocumentForm'
import LicenseeHistoryLog from './licenseeHistoryLog'

const DUMMY_DATA = {
  id: 1,
  document_name: 'KTP Eliisa.pdf',
  licensee_name: 'PT Bank Central Asia TBK',
  type: 'Agreement',
  folder: 'Personal Document',
  created_date: '09 August 2024',
  clas_status: 'Under Review',
  status: 'Active',
}

const LicenseeDocumentDetail = () => {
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
            Edit Document
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Document'
            description='The document will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Document
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Document Details'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <LicenseeDocumentForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && <LicenseeHistoryLog />}
    </>
  )
}

export default LicenseeDocumentDetail
