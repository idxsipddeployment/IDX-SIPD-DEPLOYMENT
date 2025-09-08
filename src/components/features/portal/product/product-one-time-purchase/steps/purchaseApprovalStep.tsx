import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'

interface PurchaseApprovalStepProps {
  onComplete: () => void
  isLoading?: boolean
}

const PurchaseApprovalStep = ({ onComplete, isLoading = false }: PurchaseApprovalStepProps) => {
  const form = useForm({
    defaultValues: {
      // No form fields needed for this step
    },
  })

  const handleSubmit = (data: any) => {
    onComplete()
  }

  return (
    <Form form={form} onSave={handleSubmit} isLoading={isLoading}>
      <div className='space-y-6'>
        {/* Purchase Header */}
        <FormAccordion title='Purchase'>
          <div className='space-y-6'>
            {/* Success Message */}
            <div className='bg-green-50 border border-green-200 rounded-lg p-4'>
              <div className='flex items-start gap-3'>
                <div className='w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                  <Icons.Check className='w-4 h-4 text-green-600' />
                </div>
                <div>
                  <h3 className='plabs-title-medium-16 text-green-800 mb-1'>Your order has been Approved</h3>
                  <p className='plabs-body-regular-14 text-green-700'>Here is the details of your subscription</p>
                </div>
              </div>
            </div>

            {/* Payment Date */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='When the payment was made'>Payment Date</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Input name='payment_date' placeholder='17 May 2025' className='w-full' />
              </div>
            </div>

            {/* Product Files */}
            <div className='grid grid-cols-3 gap-4 items-start'>
              <Form.Label tooltip='Download the product files' className='pt-2'>
                Product Files
              </Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Upload name='product_files' className='w-full' />
              </div>
            </div>
          </div>
        </FormAccordion>

        {/* Action Button */}
        <div className='flex justify-center mt-8'>
          <Form.Button type='button' onClick={onComplete} className='bg-brand hover:bg-brand-8 text-white px-8 py-3'>
            Back to Products
          </Form.Button>
        </div>
      </div>
    </Form>
  )
}

export default PurchaseApprovalStep
