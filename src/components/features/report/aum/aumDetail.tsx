import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import { useRouter } from 'next/router'
import AumLog from './aumLog'
import Badge from '@/components/ui/badge'
import ExcludeAum from './excludeAum'
import AumForm from './aumForm'

const DUMMY_DATA = {
  id: 1,
  licenseeName: 'PT Bank Central Asia',
  indexLicensee: 'ESG Sector Leaders IDX KEHATI',
  period: '2024-01-01',
  inputDate: '2024-01-01',
}

const AumDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <Button className='btn-outline-greyscale btn-sm whitespace-nowrap' icon='edit' onClick={() => setIsEdit(true)}>
          Edit AUM
        </Button>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Invoice Details'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        badge={<Badge status='Under Review'>Under Review</Badge>}
        actionButtons={actionButtons}
      >
        <AumForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
      </DetailCard>
      {!isEdit && <ExcludeAum />}
      {!isEdit && <AumLog />}
    </>
  )
}

export default AumDetail
