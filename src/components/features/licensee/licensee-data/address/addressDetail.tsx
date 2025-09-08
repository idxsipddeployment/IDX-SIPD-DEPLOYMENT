import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import { useRouter } from 'next/router'
import AddressLog from './addressLog'
import AddressForm from './addressForm'

const DUMMY_DATA = {
  id: 1,
  invoice_name: 'BCA Enterprise License',
  invoice_address: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
  office_phone: '022-1234567',
  mobile_phone: '081234567890',
  npwp_number: '123456789012345',
  npwp_address: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
}

const AddressDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <Button className='btn-outline-greyscale btn-sm whitespace-nowrap' icon='edit' onClick={() => setIsEdit(true)}>
          Edit Address
        </Button>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Address Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <AddressForm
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

export default AddressDetail
