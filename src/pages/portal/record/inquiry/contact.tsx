import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { INQUIRY_FORM_OPTIONS } from '@/CONSTANT/DATA/INQUIRY'
import dynamic from 'next/dynamic'
import { Phone } from 'lucide-react'

const LeafletMap = dynamic(() => import('@/components/ui/map/leafletMap'), { ssr: false })

interface ContactFormData {
  name: string
  companyName: string
  email: string
  domicile: string
  messages: string
}

const Page = () => {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<ContactFormData>({
    defaultValues: {
      name: 'Edi Rahmadi',
      companyName: 'PT Bank Central Asia TBK',
      email: 'edirahmadi@email.com',
      domicile: '',
      messages: '',
    },
  })

  const handleSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      console.log('New inquiry contact data:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert('Inquiry submitted successfully!')
      router.push('/portal/record/inquiry')
    } catch (error) {
      console.error('Error submitting inquiry:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='flex gap-6'>
      {/* Left Side - Form */}
      <CardBorder className='flex-1 flex flex-col gap-6 bg-greyscale-0'>
        {/* Header */}
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Inquiry</div>
          </div>
        </div>

        {/* Form */}
        <Form form={form} onSave={handleSubmit}>
          <FormAccordion title='Contact Us'>
            <p className='plabs-body-regular-16 text-greyscale-7 mb-6'>
              Need assistance with your need? We'll respond in one business day.
            </p>

            <div className='flex flex-col gap-4'>
              {/* Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Your full name'>Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='name' className='w-full' />
                </div>
              </div>

              {/* Company Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Your company name'>Company Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='companyName' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Email */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Your email address'>Email</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='email' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Domicile */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Select your domicile location'>Domicile</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Select
                    name='domicile'
                    placeholder='Choose domicile'
                    options={INQUIRY_FORM_OPTIONS.domicileOptions}
                    className='w-full'
                  />
                </div>
              </div>

              {/* Messages */}
              <div className='grid grid-cols-3 gap-4 items-start'>
                <Form.Label tooltip='Enter your inquiry message' className='pt-2'>
                  Messages
                </Form.Label>
                <div className='col-span-2 flex items-start gap-2'>
                  :{' '}
                  <Form.Textarea
                    name='messages'
                    placeholder='I want to subscribe IDX Data License'
                    className='w-full min-h-[120px]'
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className='flex items-center justify-center gap-3 mt-4'>
                <Form.Button
                  type='button'
                  className='w-full max-w-40 btn-outline-brand btn-sm'
                  onClick={() => router.back()}
                >
                  Cancel
                </Form.Button>
                <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
                  Submit Inquiry
                </Form.Button>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </CardBorder>

      {/* Right Side - Direct Approach */}
      <CardBorder className='w-[500px] flex flex-col gap-6 bg-brand'>
        <div className='flex items-center gap-2'>
          <div className='plabs-headline-semibold-28 text-white'>Prefer a Direct Approach?</div>
        </div>

        <div className='flex flex-col gap-4'>
          {/* Phone Number */}
          <div className='flex items-center gap-3'>
            <Phone className='w-5 h-5 text-white' />
            <div>
              <div className='plabs-body-medium-14 text-white'>Phone Number</div>
              <div className='plabs-body-regular-14 text-white'>+62 21 515 0515</div>
            </div>
          </div>

          {/* Email */}
          <div className='flex items-center gap-3'>
            <Icons.MailIcon className='w-5 h-5 text-white' />
            <div>
              <div className='plabs-body-medium-14 text-white'>Email</div>
              <div className='plabs-body-regular-14 text-white'>info@idx.co.id</div>
            </div>
          </div>

          {/* Map */}
          <div className='mt-2 relative'>
            <LeafletMap className='w-full h-[400px] relative z-0' />
            <div className='absolute bottom-0 left-0 w-full z-10 p-4'>
              <div className='flex items-start gap-3 bg-white p-2 rounded-lg'>
                <Icons.Map className='min-w-4 min-h-4 text-brand mt-1' />
                <div>
                  <div className='plabs-body-medium-14 text-greyscale-9'>Address</div>
                  <div className='plabs-body-regular-14 text-greyscale-6'>
                    Gedung Bursa Efek Indonesia,Tower 1, Lantai 6 Jl. Jend. Sudirman Kav 52-53 Jakarta Selatan 12190,
                    Indonesia
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Address */}
        </div>
      </CardBorder>
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
