import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'

interface AgreementLetterStepProps {
  initialValues?: any
  onSave: (data: any) => void
  onBack: () => void
  isSubmitting?: boolean
}

const AgreementLetterStep = ({ initialValues, onSave, onBack, isSubmitting = false }: AgreementLetterStepProps) => {
  const form = useForm({
    defaultValues: {
      agreementSigned: false,
      documentsDownloaded: false,
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues, form])

  const handleSubmit = (data: any) => {
    onSave(data)
  }

  const downloadAgreement = () => {
    // Simulate file download
    const link = document.createElement('a')
    link.href = '/api/download/agreement-letter'
    link.download = 'subscription-agreement.pdf'
    link.click()
  }

  return (
    <Form form={form} onSave={handleSubmit} isSubmitting={isSubmitting}>
      <FormAccordion title='Agreement Letter'>
        <div className='flex flex-col gap-6'>
          {/* Success Message */}
          <div className='bg-green-50 border border-green-200 rounded-lg p-4'>
            <div className='flex items-center gap-2'>
              <Icons.CircleCheck className='w-5 h-5 text-green-500' />
              <div>
                <h3 className='plabs-title-semibold-14 text-green-800'>Your order has been Approved</h3>
                <p className='plabs-body-regular-12 text-green-700'>Here is the details of your subscription</p>
              </div>
            </div>
          </div>

          {/* Subscription Details */}
          <div className='space-y-4'>
            {/* Licensee Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The licensee code for this subscription'>Licensee Code</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='bg-greyscale-2 rounded-lg px-3 py-2 w-full'>
                  <span className='plabs-body-regular-14 text-greyscale-8'>VL 204</span>
                </div>
              </div>
            </div>

            {/* Billing Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The billing code for this subscription'>Billing Code</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='bg-greyscale-2 rounded-lg px-3 py-2 w-full'>
                  <span className='plabs-body-regular-14 text-greyscale-8'>BL 204</span>
                </div>
              </div>
            </div>

            {/* Subscribe Start Date */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='When the subscription starts'>Subscribe Start Date</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='bg-greyscale-2 rounded-lg px-3 py-2 w-full'>
                  <span className='plabs-body-regular-14 text-greyscale-8'>17 May 2025</span>
                </div>
              </div>
            </div>

            {/* Agreement Letter */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Download the agreement letter'>Agreement Letter</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='border-2 border-dashed border-greyscale-4 rounded-lg p-6 w-full text-center'>
                  <div className='flex flex-col items-center gap-2'>
                    <Icons.FileClip className='w-8 h-8 text-red-500' />
                    <button
                      type='button'
                      onClick={downloadAgreement}
                      className='text-blue-600 hover:text-blue-800 plabs-body-regular-14 underline'
                    >
                      agreement letter.pdf
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FormAccordion>

      {/* Action Buttons */}
      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
          Back
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Complete Subscription
        </Form.Button>
      </div>
    </Form>
  )
}

export default AgreementLetterStep
