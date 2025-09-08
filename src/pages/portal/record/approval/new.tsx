import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { APPROVAL_FORM_OPTIONS } from '@/CONSTANT/DATA/APPROVAL'

interface AddApprovalFormData {
  name: string
  position: string
  companyName: string
  email: string
  phoneNumber: string
  approvalType: string
  period: string
  dataSource: string
  letterOfRequest: File | null
  agreeToSubmit: string[]
}

const Page = () => {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<AddApprovalFormData>({
    defaultValues: {
      name: 'Edi Rahmadi',
      position: 'Kepala Divisi',
      companyName: 'PT Bank Central Asia TBK',
      email: 'edirahmadi@email.com',
      phoneNumber: '+62 813 9232 0234',
      approvalType: '',
      period: '',
      dataSource: '',
      letterOfRequest: null,
      agreeToSubmit: [],
    },
  })

  const handleSubmit = async (data: AddApprovalFormData) => {
    // Check if user agreed to submit
    if (!data.agreeToSubmit || data.agreeToSubmit.length === 0) {
      alert('Please agree to submit this request')
      return
    }

    setIsSubmitting(true)
    try {
      console.log('New approval request data:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert('Approval request submitted successfully!')
      router.push('/portal/record/approval')
    } catch (error) {
      console.error('Error submitting approval request:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.InfoIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Inquiry</div>
        </div>
      </div>

      {/* Form */}
      <Form form={form} onSave={handleSubmit}>
        <FormAccordion title='Request Approval'>
          <p className='plabs-body-regular-16 text-greyscale-7 mb-6'>
            Need approval with your need? We'll respond in one business day.
          </p>

          <div className='flex flex-col gap-4'>
            {/* Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Your full name'>Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='name' className='w-full' />
              </div>
            </div>

            {/* Position */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Your position in the company'>Position</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='position' className='w-full' />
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

            {/* Phone Number */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Your phone number'>Phone Number</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='phoneNumber' disabled className='bg-greyscale-2 w-full' />
              </div>
            </div>

            {/* Approval Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Type of approval you need'>Approval Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Select
                  name='approvalType'
                  placeholder='Choose approval type'
                  options={APPROVAL_FORM_OPTIONS.approvalTypes}
                  className='w-full'
                />
              </div>
            </div>

            {/* Period */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Approval period'>Period</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Calendar name='period' placeholder='Choose Approval Period' className='w-full' />
              </div>
            </div>

            {/* Data Source */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Source of the data'>Data Source</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Select
                  name='dataSource'
                  placeholder='Choose Data Source'
                  options={APPROVAL_FORM_OPTIONS.dataSources}
                  className='w-full'
                />
              </div>
            </div>

            {/* Upload letter of request */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Upload your request letter document'>Upload letter of request</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Upload name='letterOfRequest' maxSize={5 * 1024 * 1024} className='w-full' />
              </div>
            </div>

            {/* Checkbox */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                &nbsp;
                <Form.Checkbox
                  name='agreeToSubmit'
                  options={[{ label: 'I agree to submit this request', value: 'agree' }]}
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
                Request Approval
              </Form.Button>
            </div>
          </div>
        </FormAccordion>
      </Form>
    </CardBorder>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
