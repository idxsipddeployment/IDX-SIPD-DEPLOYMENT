import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import SliderHeroForm from './sliderHeroForm'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'

const DUMMY_DATA = {
  hero_content_status: true,
  cta_visible: true,
  cta_link: 'https://www.google.com',
  desktop_hero_image: 'https://www.google.com',
  mobile_hero_image: 'https://www.google.com',
  headline_indonesia: 'Waspada Penipuan yang Mengatasnamakan BEI',
  body_indonesia:
    'Belakangan ini marak terjadi penipuan yang mengatasnamakan Bursa Efek Indonesia (BEI). Kami menegaskan bahwa BEI tidak pernah menawarkan produk investasi secara langsung kepada masyarakat ataupun meminta data pribadi melalui saluran informal.',
  cta_text_indonesia: 'Hubungi Kami',
  headline_english: 'Beware of Fraud in the Name of the IDX',
  body_english:
    'Recently, there has been an increase in fraudulent activities that claim to be from the Indonesian Stock Exchange (IDX). We would like to clarify that IDX does not offer direct investment products to the public or request personal data through informal channels.',
  cta_text_english: 'Contact Us',
}

const SliderHeroDetail = () => {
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
            Edit Home Page Content
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Home Page Content'
            description='The home page content will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Home Page Content
          </DeleteDialog>
        </>
      )}
    </div>
  )

  return (
    <DetailCard
      title='Home Page Content Details'
      icon={<Icons.FolderIcon className='text-brand size-5' />}
      actionButtons={actionButtons}
    >
      <SliderHeroForm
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

export default SliderHeroDetail
