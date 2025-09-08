import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import CardBorder from '@/components/ui/card/cardBorder'

interface OrderItem {
  no: number
  product: string
  fund: string
  price: string
  quantity: number
  totalPrice: string
}

interface ProductInfo {
  no: number
  productName: string
  indexLicenseType: string
}

interface OrderSummaryStepProps {
  initialValues?: any
  subscriptionData: any
  onSave: (data: any) => void
  onBack: () => void
  isSubmitting?: boolean
}

const OrderSummaryStep = ({
  initialValues,
  subscriptionData,
  onSave,
  onBack,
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

  const productDetails = subscriptionData?.step_1?.products || []

  const orderItems: OrderItem[] = [
    {
      no: 1,
      product: 'Sri Kehati',
      fund: 'Active Fund',
      price: 'Rp 3.000.000',
      quantity: 1,
      totalPrice: 'Rp 3.000.000',
    },
  ]

  const productInfo: ProductInfo[] = productDetails.map((product: any, index: number) => ({
    no: index + 1,
    productName: product.productName || 'Sri Kehati RD',
    indexLicenseType: product.indexLicenseType?.toUpperCase() || 'RD',
  }))

  const subtotal = 3000000
  const ppn = 300000
  const total = 3300000

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`
  }

  return (
    <Form form={form} onSave={handleSubmit} isSubmitting={isSubmitting}>
      {/* Order Summary */}
      <FormAccordion title='Order Summary'>
        <div className='flex flex-col gap-4 p-0'>
          {/* Table */}
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='border-b border-greyscale-4'>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>No.</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Product</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Fund</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Price</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Quantity</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item) => (
                  <tr key={item.no} className='border-b border-greyscale-3'>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.no}.</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.product}</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.fund}</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.price}</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.quantity}</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.totalPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Totals */}
          <div className='flex justify-end'>
            <div className='w-64 space-y-2'>
              <div className='flex justify-between items-center pt-2 border-t border-greyscale-4'>
                <span className='plabs-title-semibold-14 text-greyscale-10'>PPN</span>
                <span className='plabs-title-semibold-14 text-greyscale-10'>{formatCurrency(ppn)}</span>
              </div>
              <div className='flex justify-between items-center pt-2 border-t border-greyscale-4'>
                <span className='plabs-title-semibold-16 text-greyscale-10'>Total</span>
                <span className='plabs-title-semibold-16 text-greyscale-10'>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <CardBorder className='flex flex-col gap-2 bg-greyscale-1 mt-4'>
            <h3 className='plabs-title-semibold-14 text-greyscale-10'>Payment Information</h3>
            <div className='space-y-2 plabs-body-regular-12 text-greyscale-8'>
              <div>1. Active fund charge yearly</div>
            </div>
          </CardBorder>
        </div>
      </FormAccordion>

      {/* Product Information */}
      <FormAccordion title='Product Information'>
        <div className='flex flex-col gap-4 p-0'>
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='border-b border-greyscale-4'>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>No.</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Product Name</th>
                  <th className='text-right p-3 plabs-title-medium-12 text-greyscale-10'>Index License Type.</th>
                </tr>
              </thead>
              <tbody>
                {productInfo.map((item) => (
                  <tr key={item.no} className='border-b border-greyscale-3'>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.no}.</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.productName}</td>
                    <td className='p-3 plabs-body-regular-12 text-greyscale-8 text-right'>{item.indexLicenseType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </FormAccordion>

      {/* Action Buttons */}
      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
          Cancel
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Submit
        </Form.Button>
      </div>
    </Form>
  )
}

export default OrderSummaryStep
