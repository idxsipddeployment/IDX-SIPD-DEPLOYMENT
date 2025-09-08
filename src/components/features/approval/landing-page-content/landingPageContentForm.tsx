import { useState } from 'react'
import { Icons } from '@/components/ui/icons'
import DetailCard from '@/components/ui/common/detailCard'
import { Button } from '@/components/ui/button/button'
import SliderHeroForm from '../../cms/home/sliderHeroForm'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

const LandingPageContentForm = () => {
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const handleApprove = () => {
    // handle approve logic here
  }

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
  }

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

  return (
    <DetailCard title='Landing Page Content Details' icon={<Icons.ContractIcon className='text-brand' />}>
      <div className='flex flex-col gap-6'>
        <SliderHeroForm
          onSave={() => {}}
          onCancel={() => {}}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
        />
        <div className='flex items-center justify-center gap-3 mt-8'>
          <Button type='button' className='w-full max-w-64 btn-outline-red btn-sm' onClick={() => setOpenDecline(true)}>
            Decline
          </Button>
          <Button type='button' className='w-full max-w-64 btn-green btn-sm' onClick={() => setOpenApprove(true)}>
            Approve
          </Button>
        </div>

        <ApproveAlertDialog
          open={openApprove}
          onOpenChange={setOpenApprove}
          onApprove={handleApprove}
          confirmTitle='Approve Content'
          confirmDesc='Are you sure you want to approve this landing page content?'
          successTitle='Success - Approved'
          successDesc='Content has been approved successfully'
        />

        <DeclineDialog
          isOpen={openDecline}
          onClose={() => setOpenDecline(false)}
          onDecline={handleDecline}
          title='Decline Content'
          description='Are you sure you want to decline this landing page content? This action cannot be undone.'
        />
      </div>
    </DetailCard>
  )
}

export default LandingPageContentForm
