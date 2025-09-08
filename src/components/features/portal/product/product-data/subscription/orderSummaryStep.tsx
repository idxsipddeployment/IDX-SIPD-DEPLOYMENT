import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import CardBorder from '@/components/ui/card/cardBorder'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'

interface OrderItem {
  no: number
  product: string
  distributionMethods: string
  type: string
  price: string
  quantity: number
  totalPrice: string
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
  const [selectedBillingAddress, setSelectedBillingAddress] = useState<string>('')
  const [billingAddresses, setBillingAddresses] = useState([
    {
      id: 'billing_address_1',
      label: 'Billing Address 1',
      data: {
        billing_name: 'Rey',
        company_npwp: '99.999.999.9-999.999',
        address: 'Company XYZ Tower',
        country: 'Indonesia',
        province: 'DKI Jakarta',
        city: 'Jakarta Selatan',
        postal_code: '10310',
        office_phone_country: 'Indonesia (+62)',
        office_phone: '81312403065',
        mobile_phone_country: 'Indonesia (+62)',
        mobile_phone: '81312403065',
        email_type: 'Office',
        email: 'admin@companyxyz.com',
      },
    },
  ])

  const form = useForm({
    defaultValues: {
      confirmed: false,
      billingAddress: '',
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues, form])

  const handleBillingAddressChange = (value: string) => {
    // Don't apply state immediately, just store the selection
    form.setValue('billingAddress', value)
  }

  const handleCreateNewBilling = () => {
    // Apply the selected billing address when creating new
    const selectedValue = form.getValues('billingAddress')
    if (selectedValue) {
      setSelectedBillingAddress(selectedValue)
    }
    // Logic untuk create new billing address
    console.log('Create new billing address')
  }

  const getSelectedBillingData = () => {
    return billingAddresses.find((addr) => addr.id === selectedBillingAddress)?.data || null
  }

  const handleSubmit = (data: any) => {
    onSave(data)
  }

  const productDetails = subscriptionData?.step_1

  const orderItems: OrderItem[] = [
    {
      no: 1,
      product: 'IDX ITCH Total View',
      distributionMethods: productDetails?.distributionMethod || 'Direct Connection',
      type: 'Main Connection',
      price: 'Rp 44.000.000',
      quantity: 1,
      totalPrice: 'Rp 44.000.000',
    },
    {
      no: 2,
      product: 'IDX ITCH Total View',
      distributionMethods: productDetails?.distributionMethod || 'Direct Connection',
      type: 'Additional Connection',
      price: 'Rp 22.000.000',
      quantity: productDetails?.additionalConnections ? 2 : 0,
      totalPrice: productDetails?.additionalConnections ? 'Rp 44.000.000' : 'Rp 0',
    },
  ]

  const subtotal = 88000000
  const securityDeposit = 176000000
  const ppn = 26400000
  const total = 290400000

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`
  }

  return (
    <Form form={form} onSave={handleSubmit} isSubmitting={isSubmitting}>
      {/* Order Summary */}
      <FormAccordion title='Order Summary'>
        <div className='flex flex-col gap-4'>
          {/* Billing Address Selection */}
          {!selectedBillingAddress && (
            <div className='grid grid-cols-4 gap-4 items-center'>
              <Form.Label required tooltip='Select billing address'>
                Billing Address
              </Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Select
                  name='billingAddress'
                  placeholder='Select billing address'
                  options={billingAddresses.map((addr) => ({
                    label: addr.label,
                    value: addr.id,
                  }))}
                  onValueChange={handleBillingAddressChange}
                  className='w-full'
                />
              </div>
              <div className='col-span-1 flex gap-2'>
                <Button
                  type='button'
                  className='flex items-center gap-2 text-greyscale-6 btn-outline-greyscale btn-sm'
                  onClick={handleCreateNewBilling}
                  icon={<Icons.Plus className='w-4 h-4' />}
                >
                  Create New Billing
                </Button>
              </div>
            </div>
          )}

          {/* Selected Billing Address Details */}
          {selectedBillingAddress && getSelectedBillingData() && (
            <div className='flex flex-col gap-4'>
              <Button
                type='button'
                className='w-max flex items-center gap-2 text-greyscale-6 btn-outline-greyscale btn-sm'
                onClick={() => setSelectedBillingAddress('')}
                icon={<Icons.ArrowLeft className='w-4 h-4' />}
              >
                Back to Choose Billing
              </Button>
              {/* Billing Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Billing name for this order'>Billing Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='billing_name'
                    value={getSelectedBillingData()?.billing_name}
                    readOnly
                    className='w-full'
                  />
                </div>
              </div>

              {/* Company NPWP */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Company NPWP number'>Company NPWP</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Input
                    name='company_npwp'
                    value={getSelectedBillingData()?.company_npwp || '99.999.999.9-999.999'}
                    readOnly
                    className='w-full'
                  />
                </div>
              </div>

              {/* Address */}
              <div className='grid grid-cols-3 gap-4 items-start'>
                <Form.Label tooltip='Billing address' className='pt-2'>
                  Address <span className='text-red-500'>*</span>
                </Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='address' value={getSelectedBillingData()?.address} readOnly className='w-full' />
                </div>
              </div>

              {/* Country and Province */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <div></div>
                <div className='grid grid-cols-2 gap-2 col-span-2'>
                  <div className='flex items-center gap-2'>
                    :
                    <Form.Input name='country' value={getSelectedBillingData()?.country} readOnly className='w-full' />
                  </div>
                  <Form.Input name='province' value={getSelectedBillingData()?.province} readOnly className='w-full' />
                </div>
              </div>

              {/* City and Postal Code */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <div></div>
                <div className='flex items-center gap-2 col-span-2'>
                  :
                  <Form.Input name='city' value={getSelectedBillingData()?.city} readOnly className='w-full' />
                  <Form.Input
                    name='postal_code'
                    value={getSelectedBillingData()?.postal_code}
                    readOnly
                    className='w-full'
                  />
                </div>
              </div>

              {/* Office Phone */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Office phone number'>
                  Office Phone <span className='text-red-500'>*</span>
                </Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <Form.Input
                    name='office_phone_country'
                    value={getSelectedBillingData()?.office_phone_country}
                    readOnly
                    className='w-full'
                  />
                  <Form.Input
                    name='office_phone'
                    value={getSelectedBillingData()?.office_phone}
                    readOnly
                    className='w-full'
                  />
                </div>
              </div>

              {/* Mobile Phone */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Mobile phone number'>Mobile Phone</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <Form.Input
                    name='mobile_phone_country'
                    value={getSelectedBillingData()?.mobile_phone_country}
                    readOnly
                    className='w-full'
                  />
                  <Form.Input
                    name='mobile_phone'
                    value={getSelectedBillingData()?.mobile_phone}
                    readOnly
                    className='w-full'
                  />
                </div>
              </div>

              {/* Email */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Email address'>
                  Email <span className='text-red-500'>*</span>
                </Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <Form.Input
                    name='email_type'
                    value={getSelectedBillingData()?.email_type}
                    readOnly
                    className='w-full'
                  />
                  <Form.Input name='email' value={getSelectedBillingData()?.email} readOnly className='w-full' />
                </div>
              </div>
            </div>
          )}

          {/* Table */}
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='border-b border-greyscale-4'>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>No.</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Product</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Distribution Methods</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Type</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Price</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Quantity</th>
                  <th className='text-left p-3 plabs-title-medium-12 text-greyscale-10'>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {orderItems
                  .filter((item) => item.quantity > 0)
                  .map((item) => (
                    <tr key={item.no} className='border-b border-greyscale-3'>
                      <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.no}.</td>
                      <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.product}</td>
                      <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.distributionMethods}</td>
                      <td className='p-3 plabs-body-regular-12 text-greyscale-8'>{item.type}</td>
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
              <div className='flex justify-between items-center'>
                <span className='plabs-body-regular-14 text-greyscale-8'>Subtotal</span>
                <span className='plabs-title-medium-14 text-greyscale-10'>{formatCurrency(subtotal)}</span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='plabs-body-regular-14 text-greyscale-8'>Security Deposit</span>
                <span className='plabs-title-medium-14 text-greyscale-10'>{formatCurrency(securityDeposit)}</span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='plabs-body-regular-14 text-greyscale-8'>PPN</span>
                <span className='plabs-title-medium-14 text-greyscale-10'>{formatCurrency(ppn)}</span>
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
              <div>1. Security Deposit applies to all IDX Data products</div>
              <div>2. The Security Deposit is 300% of the Subscription Fee</div>
              <div>
                3. If the Licensee subscribes to more than one IDX Data product, the Security Deposit only applies to
                the product with the highest price
              </div>
              <div>4. IDX provides 1 (one) month Free Trial after the Licensee subscribed to IDX Data product</div>
            </div>
          </CardBorder>
        </div>
      </FormAccordion>

      {/* Action Buttons */}
      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
          Back
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Submit
        </Form.Button>
      </div>
    </Form>
  )
}

export default OrderSummaryStep
