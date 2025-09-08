import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button/button'
import CardBorder from '@/components/ui/card/cardBorder'

interface OrderSummaryStepProps {
  initialValues?: any
  productData?: any
  onSave: (data: any) => void
  onBack: () => void
  isLoading?: boolean
  isSubmitting?: boolean
}

const OrderSummaryStep = ({
  initialValues,
  productData,
  onSave,
  onBack,
  isLoading = false,
  isSubmitting = false,
}: OrderSummaryStepProps) => {
  const form = useForm({
    defaultValues: {
      confirmed: false,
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

  const orderData = {
    product: 'IDX Equity & Derivative Log Data',
    period: productData ? `${productData.start_month} - ${productData.end_month}` : 'January - April 2025',
    nsp: 'PT Cyberindo Aditama',
    price: 'Rp 3.000.000',
    quantity: 4,
    totalPrice: 'Rp 3.000.000',
    ppn: 'Rp 300.000',
    total: 'Rp 3.300.000',
  }

  return (
    <Form form={form} onSave={handleSubmit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Order Summary'>
        <div className='flex flex-col gap-4'>
          {/* Order Table */}
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='border-b border-greyscale-3'>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>No.</th>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>Product</th>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>Period</th>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>NSP</th>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>Price</th>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>Quantity</th>
                  <th className='text-left py-3 plabs-body-medium-12 text-greyscale-8'>Total Price</th>
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-greyscale-2'>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>1.</td>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>{orderData.product}</td>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>{orderData.period}</td>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>{orderData.nsp}</td>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>{orderData.price}</td>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>{orderData.quantity}</td>
                  <td className='py-3 plabs-body-regular-12 text-greyscale-8'>{orderData.totalPrice}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className='flex justify-end mt-6'>
            <div className='w-64 space-y-2'>
              <div className='flex justify-between items-center'>
                <span className='plabs-body-regular-12 text-greyscale-8'>PPN</span>
                <span className='plabs-body-regular-12 text-greyscale-8'>{orderData.ppn}</span>
              </div>
              <div className='flex justify-between items-center pt-2 border-t border-greyscale-3'>
                <span className='plabs-body-medium-14 text-greyscale-9'>Total</span>
                <span className='plabs-body-medium-14 text-greyscale-9'>{orderData.total}</span>
              </div>
            </div>
          </div>
        </div>
      </FormAccordion>

      {/* Payment Information */}
      <CardBorder className='flex flex-col gap-2 bg-greyscale-1 mt-4'>
        <h3 className='plabs-title-semibold-14 text-greyscale-10'>Payment Information</h3>
        <div className='space-y-2 plabs-body-regular-12 text-greyscale-8'>
          <p>1. You will get detailed information for purchasing in your email</p>
          <p>2. Every purchased will be through financial division of PT Bursa Efek Indonesia</p>{' '}
        </div>
      </CardBorder>

      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
          Cancel
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Next
        </Form.Button>
      </div>
    </Form>
  )
}

export default OrderSummaryStep
