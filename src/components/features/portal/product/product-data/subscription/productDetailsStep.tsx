import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { SUBSCRIPTION_FORM_DATA } from '@/CONSTANT/DATA/PRODUCT_DATA'

interface ProductDetailsStepProps {
  initialValues?: any
  onSave: (data: any) => void
  onCancel: () => void
  isSubmitting?: boolean
}

const ProductDetailsStep = ({ initialValues, onSave, onCancel, isSubmitting = false }: ProductDetailsStepProps) => {
  const form = useForm({
    defaultValues: {
      distributionMethod: '',
      networkServiceProvider: '',
      mainConnectionFee: 'IDR 44.000.000',
      additionalConnections: '',
      additionalConnectionFee: 'IDR 22.000.000',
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
    <Form form={form} onSave={handleSubmit} isSubmitting={isSubmitting}>
      {/* Subscription Information */}
      <FormAccordion title='Subscription Information'>
        <div className='flex flex-col gap-4'>
          {/* Distribution Methods */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Select the distribution method'>
              Distribution Methods
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='distributionMethod'
                placeholder='Select distribution method'
                options={SUBSCRIPTION_FORM_DATA.distributionMethods}
                className='w-full'
              />
            </div>
          </div>

          {/* Network Service Provider */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Select the network service provider'>
              Network Service Provider
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='networkServiceProvider'
                placeholder='Select network service provider'
                options={SUBSCRIPTION_FORM_DATA.networkServiceProviders}
                className='w-full'
              />
            </div>
          </div>
        </div>
      </FormAccordion>

      {/* Fee Information */}
      <FormAccordion title='Fee Information'>
        <div className='flex flex-col gap-4'>
          {/* Main Connection Fee */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label tooltip='Main connection fee amount'>Main Connection Fee</Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <div className='flex w-full'>
                <div className='bg-greyscale-2 border border-r-0 border-greyscale-4 rounded-l-lg px-3 py-2 text-greyscale-8 plabs-body-regular-14'>
                  IDR
                </div>
                <Form.Input name='mainConnectionFee' value='44.000.000' readOnly className='rounded-l-none' />
              </div>
            </div>
          </div>

          {/* Additional Connections */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Select additional connections'>
              Additional Connections
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='additionalConnections'
                placeholder='Select additional connections'
                options={SUBSCRIPTION_FORM_DATA.additionalConnections}
                className='w-full'
              />
            </div>
          </div>

          {/* Additional Connection Fee */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label tooltip='Additional connection fee amount'>Additional Connection Fee</Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <div className='flex w-full'>
                <div className='bg-greyscale-2 border border-r-0 border-greyscale-4 rounded-l-lg px-3 py-2 text-greyscale-8 plabs-body-regular-14'>
                  IDR
                </div>
                <Form.Input name='additionalConnectionFee' value='22.000.000' readOnly className='rounded-l-none' />
              </div>
            </div>
          </div>
        </div>
      </FormAccordion>

      {/* Action Buttons */}
      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onCancel}>
          Cancel
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Next Step
        </Form.Button>
      </div>
    </Form>
  )
}

export default ProductDetailsStep
