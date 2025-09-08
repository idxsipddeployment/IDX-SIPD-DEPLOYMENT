import { useForm } from 'react-hook-form'
import { useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

interface InvoicingAddressFormData {
  invoiceName: string
  invoiceAddress: string
  city: string
  province: string
  country: string
  postalCode: string
  officePhone: string
  mobilePhone: string
}

interface NpwpAddressFormData {
  npwpNumber: string
  npwpAddress: string
  city: string
  province: string
  country: string
  postalCode: string
}

export const AddressInfo = () => {
  const [isEditing, setIsEditing] = useState(false)

  const invoicingForm = useForm<InvoicingAddressFormData>({
    defaultValues: {
      invoiceName: 'BCA Market',
      invoiceAddress: 'Jl. Setrasari Tengah no.10',
      city: 'Bandung',
      province: 'West Java',
      country: 'Indonesia',
      postalCode: '40264',
      officePhone: 'Indonesia (+62)',
      mobilePhone: 'Indonesia (+62)',
    },
  })

  const npwpForm = useForm<NpwpAddressFormData>({
    defaultValues: {
      npwpNumber: '0340 7500 6100 9000',
      npwpAddress: 'Jl. Setrasari Tengah no.10',
      city: 'Bandung',
      province: 'West Java',
      country: 'Indonesia',
      postalCode: '40264',
    },
  })

  const handleEditAddress = () => {
    setIsEditing(!isEditing)
  }

  const handleInvoicingSubmit = async (data: InvoicingAddressFormData) => {
    console.log('Invoicing address data:', data)
  }

  const handleNpwpSubmit = async (data: NpwpAddressFormData) => {
    console.log('NPWP address data:', data)
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Address Details</div>
        </div>
        <div className='flex items-center gap-2'>
          <Button
            onClick={handleEditAddress}
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.Edit2 className='w-4 h-4' />}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Address'}
          </Button>
        </div>
      </div>

      {/* Invoicing Address Information Form */}
      <Form form={invoicingForm} onSave={handleInvoicingSubmit}>
        <FormAccordion title='Invoicing Address Information'>
          <div className='flex flex-col gap-4'>
            {/* Invoice Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The name for invoicing'>Invoice Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='invoiceName'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Invoice Address */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The address for invoicing'>Invoice Address</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='invoiceAddress'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* City, Province, Country */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <div className='flex gap-2 w-full'>
                  <Form.Input
                    name='city'
                    disabled={!isEditing}
                    placeholder='City'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='province'
                    disabled={!isEditing}
                    placeholder='Province'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='country'
                    disabled={!isEditing}
                    placeholder='Country'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                </div>
              </div>
            </div>

            {/* Postal Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='postalCode'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Office Phone */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The office phone number'>Office Phone</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='officePhone'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Mobile Phone */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The mobile phone number'>Mobile Phone</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='mobilePhone'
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

      {/* NPWP Address Information Form */}
      <Form form={npwpForm} onSave={handleNpwpSubmit}>
        <FormAccordion title='NPWP Address Information'>
          <div className='flex flex-col gap-4'>
            {/* NPWP Number */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The NPWP tax number'>NPWP Number</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='npwpNumber'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* NPWP Address */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The address for NPWP'>NPWP Address</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='npwpAddress'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* City, Province, Country */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <div className='flex gap-2 w-full'>
                  <Form.Input
                    name='city'
                    disabled={!isEditing}
                    placeholder='City'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='province'
                    disabled={!isEditing}
                    placeholder='Province'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='country'
                    disabled={!isEditing}
                    placeholder='Country'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                </div>
              </div>
            </div>

            {/* Postal Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='postalCode'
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
