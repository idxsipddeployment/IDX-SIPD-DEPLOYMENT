import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import { useRouter } from 'next/router'
import AddressLog from './picLog'
import PICForm from './picForm'

const DUMMY_DATA = {
  id: 1,
  pic_name: 'BCA Market',
  pic_position: 'Komp. Perkantoran Landmarc Pluit Tower A8 Lt. 6 - Biro Kustodian',
  pic_type: '14450',
  pic_address: 'info@bca.co.id',
  pic_email: '081248120123',
  pic_office_phone: '081248120123',
  pic_mobile_phone: '081248120123',
}

const PICDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <Button className='btn-outline-greyscale btn-sm whitespace-nowrap' icon='edit' onClick={() => setIsEdit(true)}>
          Edit Person in Charge
        </Button>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='PIC Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <PICForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && <AddressLog />}
    </>
  )
}

export default PICDetail
