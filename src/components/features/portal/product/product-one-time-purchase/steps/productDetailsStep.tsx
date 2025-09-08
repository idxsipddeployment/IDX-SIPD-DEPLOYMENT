import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button/button'

interface ProductDetailsStepProps {
  initialValues?: any
  onSave: (data: any) => void
  onCancel: () => void
  isLoading?: boolean
  isSubmitting?: boolean
}

const ProductDetailsStep = ({
  initialValues,
  onSave,
  onCancel,
  isLoading = false,
  isSubmitting = false,
}: ProductDetailsStepProps) => {
  const form = useForm({
    defaultValues: {
      start_month: 'January 2025',
      end_month: 'April 2025',
      price: 12000000,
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

  return (
    <Form form={form} onSave={handleSubmit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Product Details'>
        <div className='flex flex-col gap-4'>
          {/* Data Period */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Select the data period for purchase'>
              Data Period
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <div className='grid grid-cols-2 gap-4 w-full'>
                <div>
                  <Form.Select
                    name='start_month'
                    placeholder='January 2025'
                    options={[
                      { value: 'January 2025', label: 'January 2025' },
                      { value: 'February 2025', label: 'February 2025' },
                      { value: 'March 2025', label: 'March 2025' },
                      { value: 'April 2025', label: 'April 2025' },
                    ]}
                    className='w-full'
                  />
                  <Form.Label className='!text-xs mt-2'>Start Month</Form.Label>
                </div>
                <div>
                  <Form.Select
                    name='end_month'
                    placeholder='April 2025'
                    options={[
                      { value: 'April 2025', label: 'April 2025' },
                      { value: 'May 2025', label: 'May 2025' },
                      { value: 'June 2025', label: 'June 2025' },
                      { value: 'July 2025', label: 'July 2025' },
                    ]}
                    className='w-full'
                  />
                  <Form.Label className='!text-xs mt-2'>End Month</Form.Label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FormAccordion>

      <FormAccordion title='Fee Information'>
        <div className='flex flex-col gap-4'>
          {/* Price */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label tooltip='Total price for the data purchase'>Price</Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <div className='flex items-center gap-3 w-full'>
                <span className='plabs-body-regular-14 text-greyscale-8'>IDR</span>
                <Form.Input
                  name='price'
                  value={form.watch('price')?.toLocaleString('id-ID') || '12.000.000'}
                  disabled
                  className='w-full bg-greyscale-1 text-greyscale-8'
                />
              </div>
            </div>
          </div>
        </div>
      </FormAccordion>

      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onCancel}>
          Cancel
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Next
        </Form.Button>
      </div>
    </Form>
  )
}

export default ProductDetailsStep
