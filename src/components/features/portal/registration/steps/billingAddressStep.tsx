import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useForm, useFieldArray } from 'react-hook-form'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'

interface BillingAddressStepProps {
  initialValues?: any
  onSave: (data: any) => void
  onBack: () => void
  isLoading?: boolean
  isSubmitting?: boolean
}

const BillingAddressStep = ({
  initialValues,
  onSave,
  onBack,
  isLoading = false,
  isSubmitting = false,
}: BillingAddressStepProps) => {
  const form = useForm({
    defaultValues: {
      billingAddresses: [
        {
          billing_name: '',
          address: '',
          country: 'Indonesia',
          province: '',
          city: '',
          postal_code: '',
          office_phone_country: 'Indonesia (+62)',
          office_phone: '',
          mobile_phone_country: 'Indonesia (+62)',
          mobile_phone: '',
          email_type: 'Office',
          email: '',
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'billingAddresses',
  })

  useEffect(() => {
    if (initialValues && initialValues.billingAddresses) {
      form.reset({ billingAddresses: initialValues.billingAddresses })
    }
  }, [initialValues, form])

  const handleSubmit = (data: any) => {
    onSave(data)
  }

  return (
    <Form form={form} onSave={handleSubmit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Billing & Address Information'>
        <div className='flex flex-col gap-8'>
          {fields.map((field, idx) => (
            <div key={field.id} className='border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0'>
              {fields.length > 1 && (
                <div className='flex justify-between items-center mb-4'>
                  <h4 className='text-sm font-medium text-gray-700'>Billing Address {idx + 1}</h4>
                  <Button type='button' onClick={() => remove(idx)} className='text-red-500 hover:text-red-700'>
                    Remove
                  </Button>
                </div>
              )}
              <div className='flex flex-col gap-4'>
                {/* Billing Name */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Enter the billing name for this account'>Billing Name</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Input name={`billingAddresses.${idx}.billing_name`} placeholder='Rey' className='w-full' />
                  </div>
                </div>
                {/* Address */}
                <div className='grid grid-cols-3 gap-4 items-start'>
                  <Form.Label tooltip='Enter the billing address' className='pt-2'>
                    Address
                  </Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :
                    <Form.Textarea
                      name={`billingAddresses.${idx}.address`}
                      placeholder='Gedung Menara BCA'
                      rows={3}
                      className='w-full'
                    />
                  </div>
                </div>
                {/* Country and Province */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <div></div>
                  <div className='grid grid-cols-2 gap-2 col-span-2'>
                    <div className='flex items-center gap-2'>
                      :
                      <Form.Select
                        name={`billingAddresses.${idx}.country`}
                        placeholder='Indonesia'
                        options={[
                          { value: 'indonesia', label: 'Indonesia' },
                          { value: 'singapore', label: 'Singapore' },
                          { value: 'malaysia', label: 'Malaysia' },
                        ]}
                        className='w-full'
                      />
                    </div>
                    <Form.Select
                      name={`billingAddresses.${idx}.province`}
                      placeholder='DKI Jakarta'
                      options={[
                        { value: 'dki_jakarta', label: 'DKI Jakarta' },
                        { value: 'west_java', label: 'West Java' },
                        { value: 'central_java', label: 'Central Java' },
                      ]}
                      className='w-full'
                    />
                  </div>
                </div>
                {/* City and Postal Code */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <div></div>
                  <div className='flex items-center gap-2 col-span-2'>
                    :
                    <Form.Select
                      name={`billingAddresses.${idx}.city`}
                      placeholder='Jakarta Selatan'
                      options={[
                        { value: 'jakarta_selatan', label: 'Jakarta Selatan' },
                        { value: 'jakarta_pusat', label: 'Jakarta Pusat' },
                        { value: 'jakarta_utara', label: 'Jakarta Utara' },
                      ]}
                      className='w-full'
                    />
                    <Form.Select
                      name={`billingAddresses.${idx}.postal_code`}
                      placeholder='10310'
                      options={[
                        { value: '10310', label: '10310' },
                        { value: '10320', label: '10320' },
                        { value: '10330', label: '10330' },
                      ]}
                      className='w-full'
                    />
                  </div>
                </div>
                {/* Office Phone */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Enter the office phone number'>Office Phone</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :
                    <Form.Select
                      name={`billingAddresses.${idx}.office_phone_country`}
                      placeholder='Indonesia (+62)'
                      options={[
                        { value: 'indonesia', label: 'Indonesia (+62)' },
                        { value: 'singapore', label: 'Singapore (+65)' },
                      ]}
                      className='w-full'
                    />
                    <Form.Input
                      name={`billingAddresses.${idx}.office_phone`}
                      placeholder='81312403065'
                      className='w-full'
                    />
                  </div>
                </div>
                {/* Mobile Phone */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Enter the mobile phone number'>Mobile Phone</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :
                    <Form.Select
                      name={`billingAddresses.${idx}.mobile_phone_country`}
                      placeholder='Indonesia (+62)'
                      options={[
                        { value: 'indonesia', label: 'Indonesia (+62)' },
                        { value: 'singapore', label: 'Singapore (+65)' },
                      ]}
                      className='w-full'
                    />
                    <Form.Input
                      name={`billingAddresses.${idx}.mobile_phone`}
                      placeholder='81312403065'
                      className='w-full'
                    />
                  </div>
                </div>
                {/* Email */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Enter the email address'>Email</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :
                    <Form.Select
                      name={`billingAddresses.${idx}.email_type`}
                      placeholder='Office'
                      options={[
                        { value: 'office', label: 'Office' },
                        { value: 'personal', label: 'Personal' },
                      ]}
                      className='w-full'
                    />
                    <Form.Input
                      name={`billingAddresses.${idx}.email`}
                      placeholder='rey@bca.co.id'
                      type='email'
                      className='w-full'
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className='flex justify-center mt-4'>
            <Button
              type='button'
              className='flex items-center gap-2 text-greyscale-6'
              onClick={() =>
                append({
                  billing_name: '',
                  address: '',
                  country: 'Indonesia',
                  province: '',
                  city: '',
                  postal_code: '',
                  office_phone_country: 'Indonesia (+62)',
                  office_phone: '',
                  mobile_phone_country: 'Indonesia (+62)',
                  mobile_phone: '',
                  email_type: 'Office',
                  email: '',
                })
              }
              icon={<Icons.Plus className='w-4 h-4' />}
            >
              Add More Billing Address
            </Button>
          </div>
        </div>
      </FormAccordion>
      <div className='flex items-center justify-center gap-3 mt-4'>
        <Button className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
          Back
        </Button>
        <Button className='w-full max-w-40 btn-outline-brand btn-sm' onClick={() => handleSubmit(form.getValues())}>
          Skip and Save
        </Button>
        <Button className='w-full max-w-40 btn-brand btn-sm' onClick={() => form.handleSubmit(handleSubmit)()}>
          Next Step
        </Button>
      </div>
    </Form>
  )
}

export default BillingAddressStep
