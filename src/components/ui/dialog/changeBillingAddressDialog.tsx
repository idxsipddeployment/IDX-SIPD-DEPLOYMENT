import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog'
import { Button } from '../button/button'
import Form from '../form'
import { Icons } from '../icons'

interface ChangeBillingAddressDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: BillingAddressFormData) => void
  isLoading?: boolean
  currentAddress?: string
}

interface BillingAddressFormData {
  selectedAddress: string
  billingName: string
  companyNpwp: string
  address: string
  country: string
  province: string
  city: string
  postalCode: string
  officePhoneCountry: string
  officePhone: string
  mobilePhoneCountry: string
  mobilePhone: string
  emailType: string
  email: string
}

const ChangeBillingAddressDialog = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
  currentAddress = '',
}: ChangeBillingAddressDialogProps) => {
  const [showNewAddressForm, setShowNewAddressForm] = useState(false)

  const form = useForm<BillingAddressFormData>({
    defaultValues: {
      selectedAddress: 'Company XYZ Head Quarters',
      billingName: 'Company XYZ Head Quarters',
      companyNpwp: '99.999.999.9-999.999',
      address: 'Company XYZ Tower',
      country: 'Indonesia',
      province: 'DKI Jakarta',
      city: 'Jakarta Selatan',
      postalCode: '10310',
      officePhoneCountry: 'Indonesia (+62)',
      officePhone: '81312403065',
      mobilePhoneCountry: 'Indonesia (+62)',
      mobilePhone: '81312403065',
      emailType: 'Office',
      email: 'admin@companyxyz.com',
    },
  })

  const handleSubmit = (data: BillingAddressFormData) => {
    onSubmit(data)
  }

  const handleClose = () => {
    form.reset()
    setShowNewAddressForm(false)
    onClose()
  }

  const renderAddressSelection = () => (
    <div className='space-y-6'>
      <div className='text-center'>
        <p className='text-sm text-greyscale-6 mb-4'>Are you sure you want to change billing address?</p>
      </div>

      <div className='space-y-4'>
        <Form.Select
          label='Billing Address'
          name='selectedAddress'
          className='w-full'
          required
          options={[
            { label: 'Company XYZ Head Quarters', value: 'Company XYZ Head Quarters' },
            { label: 'Company XYZ Branch Office', value: 'Company XYZ Branch Office' },
            { label: 'Company XYZ Warehouse', value: 'Company XYZ Warehouse' },
          ]}
        />

        <Button
          onClick={() => setShowNewAddressForm(true)}
          className='btn-outline-brand btn-sm w-full !justify-center !items-center'
          icon={<Icons.Plus className='w-4 h-4' />}
        >
          Create New Billing Address
        </Button>
      </div>

      <div className='flex items-center gap-3'>
        <Button
          type='button'
          onClick={handleClose}
          className='w-full btn-outline-greyscale btn-sm'
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type='submit' className='w-full btn-brand btn-sm' disabled={isLoading}>
          Change Billing Address
        </Button>
      </div>
    </div>
  )

  const renderNewAddressForm = () => (
    <div className='space-y-6 max-h-[60vh] overflow-y-auto'>
      <div className='flex items-center gap-2 mb-4'>
        <Button
          onClick={() => setShowNewAddressForm(false)}
          className='p-0 h-auto bg-transparent border-none hover:bg-transparent'
        >
          <Icons.ArrowLeft className='w-4 h-4 text-greyscale-6' />
        </Button>
        <span className='text-sm text-greyscale-6'>Back to Choose Billing Address</span>
      </div>

      <div className='space-y-4'>
        <Form.Input label='Billing Name' name='billingName' className='w-full' required />

        <Form.Input label='Company NPWP' name='companyNpwp' className='w-full' required />

        <Form.Input label='Address' name='address' className='w-full' required />

        <div className='grid grid-cols-2 gap-4'>
          <Form.Select
            label='Country'
            name='country'
            className='w-full'
            required
            options={[
              { label: 'Indonesia', value: 'Indonesia' },
              { label: 'Malaysia', value: 'Malaysia' },
              { label: 'Singapore', value: 'Singapore' },
            ]}
          />
          <Form.Select
            label='Province'
            name='province'
            className='w-full'
            required
            options={[
              { label: 'DKI Jakarta', value: 'DKI Jakarta' },
              { label: 'Jawa Barat', value: 'Jawa Barat' },
              { label: 'Jawa Tengah', value: 'Jawa Tengah' },
            ]}
          />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <Form.Select
            label='City'
            name='city'
            className='w-full'
            required
            options={[
              { label: 'Jakarta Selatan', value: 'Jakarta Selatan' },
              { label: 'Jakarta Pusat', value: 'Jakarta Pusat' },
              { label: 'Jakarta Utara', value: 'Jakarta Utara' },
            ]}
          />
          <Form.Input label='Postal Code' name='postalCode' className='w-full' required />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <Form.Select
            label='Office Phone Country'
            name='officePhoneCountry'
            className='w-full'
            required
            options={[
              { label: 'Indonesia (+62)', value: 'Indonesia (+62)' },
              { label: 'Malaysia (+60)', value: 'Malaysia (+60)' },
              { label: 'Singapore (+65)', value: 'Singapore (+65)' },
            ]}
          />
          <Form.Input label='Office Phone' name='officePhone' className='w-full' required />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <Form.Select
            label='Mobile Phone Country'
            name='mobilePhoneCountry'
            className='w-full'
            required
            options={[
              { label: 'Indonesia (+62)', value: 'Indonesia (+62)' },
              { label: 'Malaysia (+60)', value: 'Malaysia (+60)' },
              { label: 'Singapore (+65)', value: 'Singapore (+65)' },
            ]}
          />
          <Form.Input label='Mobile Phone' name='mobilePhone' className='w-full' required />
        </div>

        <div className='grid grid-cols-2 gap-4'>
          <Form.Select
            label='Email Type'
            name='emailType'
            className='w-full'
            required
            options={[
              { label: 'Office', value: 'Office' },
              { label: 'Personal', value: 'Personal' },
              { label: 'Billing', value: 'Billing' },
            ]}
          />
          <Form.Input label='Email' name='email' className='w-full' required />
        </div>
      </div>

      <div className='flex items-center gap-3 sticky bottom-0 bg-white pt-4 border-t'>
        <Button
          type='button'
          onClick={handleClose}
          className='w-full btn-outline-greyscale btn-sm'
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type='submit' className='w-full btn-brand btn-sm' disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Change Billing Address'}
        </Button>
      </div>
    </div>
  )

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className='max-w-2xl max-h-[90vh] overflow-y-auto'>
        <Form form={form} onSave={handleSubmit}>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2'>Change Billing Address</DialogTitle>
            <DialogDescription>
              {showNewAddressForm ? 'Create new billing address' : 'Choose billing address'}
            </DialogDescription>
          </DialogHeader>

          {showNewAddressForm ? renderNewAddressForm() : renderAddressSelection()}
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default ChangeBillingAddressDialog
