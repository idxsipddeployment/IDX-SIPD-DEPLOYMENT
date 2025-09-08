import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import { Button } from '../button/button'
import { Input } from '../form/input'
import { Label } from '../form/label'
import { Textarea } from '../form/textarea'

interface BillingAddressDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentAddress?: string
  onSave?: (address: string) => void
}

export function BillingAddressDialog({ open, onOpenChange, currentAddress = '', onSave }: BillingAddressDialogProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    address: currentAddress,
    city: '',
    postalCode: '',
    country: 'Indonesia',
  })

  const handleNext = () => {
    if (step === 1) {
      setStep(2)
    }
  }

  const handleBack = () => {
    if (step === 2) {
      setStep(1)
    }
  }

  const handleSave = () => {
    const fullAddress = `${formData.address}, ${formData.city} ${formData.postalCode}, ${formData.country}`
    onSave?.(fullAddress)
    onOpenChange(false)
    setStep(1)
  }

  const handleCancel = () => {
    onOpenChange(false)
    setStep(1)
    setFormData({
      address: currentAddress,
      city: '',
      postalCode: '',
      country: 'Indonesia',
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[600px]'>
        <DialogHeader>
          <DialogTitle className='text-xl font-semibold'>
            {step === 1 ? 'Change Billing Address' : 'Confirm Billing Address'}
          </DialogTitle>
        </DialogHeader>

        {step === 1 ? (
          <div className='space-y-6'>
            <div className='space-y-4'>
              <div>
                <Label htmlFor='address' className='text-sm font-medium'>
                  Billing Address
                </Label>
                <Textarea
                  id='address'
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder='Enter billing address'
                  className='mt-1'
                  rows={3}
                />
              </div>

              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <Label htmlFor='city' className='text-sm font-medium'>
                    City
                  </Label>
                  <Input
                    id='city'
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder='Enter city'
                    className='mt-1'
                  />
                </div>

                <div>
                  <Label htmlFor='postalCode' className='text-sm font-medium'>
                    Postal Code
                  </Label>
                  <Input
                    id='postalCode'
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    placeholder='Enter postal code'
                    className='mt-1'
                  />
                </div>
              </div>

              <div>
                <Label htmlFor='country' className='text-sm font-medium'>
                  Country
                </Label>
                <Input
                  id='country'
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className='mt-1'
                />
              </div>
            </div>

            <div className='flex justify-end space-x-3'>
              <Button className='btn-outline-greyscale flex-1' onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleNext} disabled={!formData.address.trim()}>
                Next
              </Button>
            </div>
          </div>
        ) : (
          <div className='space-y-6'>
            <div className='bg-gray-50 p-4 rounded-lg'>
              <h3 className='font-medium text-sm text-gray-700 mb-2'>New Billing Address:</h3>
              <p className='text-sm text-gray-600'>
                {formData.address}, {formData.city} {formData.postalCode}, {formData.country}
              </p>
            </div>

            <div className='flex justify-end space-x-3'>
              <Button className='btn-outline-greyscale flex-1' onClick={handleBack}>
                Back
              </Button>
              <Button
                className='btn-brand flex-1'
              onClick={handleSave}>Save Changes</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
