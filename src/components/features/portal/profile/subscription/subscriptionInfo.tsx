import { useForm } from 'react-hook-form'
import { useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import TerminateProductDialog from '@/components/ui/dialog/terminateProductDialog'

interface SubscriptionFormData {
  licenseeCode: string
  subscriptionDate: string
  numberOfConnection: string
  connectionSource: string
  subscriptionFee: string
}

interface ProductFormData {
  productName: string
  usagePurpose: string
  intendedUse: string
  productLaunchDate: string
  distributionMethod: string
  timeOfDistribution: string
  marketCategory: string
  companyType: string
}

export const SubscriptionInfo = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [openTerminate, setOpenTerminate] = useState(false)
  const subscriptionForm = useForm<SubscriptionFormData>({
    defaultValues: {
      licenseeCode: 'VL0234',
      subscriptionDate: '09 August 2024',
      numberOfConnection: '1 Connection',
      connectionSource: 'IDX',
      subscriptionFee: 'IDR 5,500,000',
    },
  })

  const productForm = useForm<ProductFormData>({
    defaultValues: {
      productName: 'IDX ITCH Total View',
      usagePurpose: 'Data Display',
      intendedUse: 'Mobile Website Terminal',
      productLaunchDate: '12 January 2025',
      distributionMethod: 'Direct Connection',
      timeOfDistribution: 'Real Time',
      marketCategory: 'Equity/Derivative',
      companyType: 'Data Vendor Broker',
    },
  })

  const handleSubscriptionSubmit = async (data: SubscriptionFormData) => {
    console.log('Subscription data:', data)
  }

  const handleProductSubmit = async (data: ProductFormData) => {
    console.log('Product data:', data)
  }

  const handleEditSubscription = () => {
    setIsEditing(!isEditing)
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Subscription Details</div>
        </div>
        <div className='flex items-center gap-2'>
          <Button
            onClick={handleEditSubscription}
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.Edit2 className='w-4 h-4' />}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Subscription'}
          </Button>
          <Button
            onClick={() => setOpenTerminate(true)}
            className='btn-brand btn-sm'
            icon={<Icons.FileX2 className='w-4 h-4' />}
          >
            Terminate Product
          </Button>
        </div>
        <TerminateProductDialog
          isOpen={openTerminate}
          onClose={() => setOpenTerminate(false)}
          onTerminate={(data) => {
            console.log('Terminating product:', data)
            setOpenTerminate(false)
            alert('Product terminated!')
          }}
          productName={productForm.getValues('productName')}
        />
      </div>

      {/* Subscription Information Form */}
      <Form form={subscriptionForm} onSave={handleSubscriptionSubmit}>
        <FormAccordion title='Subscription Information'>
          <div className='flex flex-col gap-4'>
            {/* Licensee Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The licensee code for this subscription'>Licensee Code</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='licenseeCode'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Billing Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The billing code for this subscription'>Billing Code</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='billingCode'
                  value='BL0234'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Subscription Date */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='When the subscription was created'>Subscription Date</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='subscriptionDate'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Number of Connection */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The number of connections allowed'>Number of Connection</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='numberOfConnection'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Connection Source */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The source of the connection'>Connection Source</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='connectionSource'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Subscription Fee */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The fee for this subscription'>Subscription Fee</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='subscriptionFee'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className='flex items-center justify-center gap-3 mt-4'>
              {isEditing && (
                <>
                  <Form.Button
                    type='button'
                    className='w-full max-w-40 btn-outline-brand btn-sm'
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Form.Button>
                  <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
                    Save Changes
                  </Form.Button>
                </>
              )}
            </div>
          </div>
        </FormAccordion>
      </Form>

      {/* Product Information Form */}
      <Form form={productForm} onSave={handleProductSubmit}>
        <FormAccordion title='Product Information'>
          <div className='flex flex-col gap-4'>
            {/* Product Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The name of the product'>Product Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='productName'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Usage Purpose */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The purpose of using this product'>Usage Purpose</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='usagePurpose'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Intended Use */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='How the product will be used'>Intended Use</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='intendedUse'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Product Launch Date */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='When the product was launched'>Product Launch Date</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='productLaunchDate'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Distribution Method */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='How the product is distributed'>Distribution Method</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='distributionMethod'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Time of Distribution */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='When the product is distributed'>Time of Distribution</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='timeOfDistribution'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Market Category */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The market category for this product'>Market Category</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='marketCategory'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Company Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The type of company'>Company Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='companyType'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>
          </div>
        </FormAccordion>
      </Form>
    </CardBorder>
  )
}
