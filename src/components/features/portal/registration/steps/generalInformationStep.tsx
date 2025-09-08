import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'

interface GeneralInformationStepProps {
  initialValues?: any
  onSave: (data: any) => void
  isLoading?: boolean
  isSubmitting?: boolean
}

const GeneralInformationStep = ({
  initialValues,
  onSave,
  isLoading = false,
  isSubmitting = false,
}: GeneralInformationStepProps) => {
  const form = useForm({
    defaultValues: {
      company_name: '',
      account_type: '',
      company_type: '',
      licensee_domicile: '',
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
      website: '',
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
      <FormAccordion title='General Information'>
        <div className='flex flex-col gap-4'>
          {/* Company Name */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Company Name
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              : <Form.Input name='company_name' placeholder='PT Bank BCA' className='w-full' />
            </div>
          </div>

          {/* Account Type */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Account Type
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='account_type'
                placeholder='Company'
                options={[
                  { value: 'company', label: 'Company' },
                  { value: 'individual', label: 'Individual' },
                ]}
                className='w-full'
              />
            </div>
          </div>

          {/* Company Type */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Company Type
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='company_type'
                placeholder='Data Vendor'
                options={[
                  { value: 'data_vendor', label: 'Data Vendor' },
                  { value: 'financial_institution', label: 'Financial Institution' },
                  { value: 'investment_manager', label: 'Investment Manager' },
                ]}
                className='w-full'
              />
            </div>
          </div>

          {/* Licensee Domicile */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Licensee Domicile
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='licensee_domicile'
                placeholder='Local'
                options={[
                  { value: 'local', label: 'Local' },
                  { value: 'foreign', label: 'Foreign' },
                ]}
                className='w-full'
              />
            </div>
          </div>

          {/* Address */}
          <div className='grid grid-cols-3 gap-4 items-start'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Address
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Textarea name='address' placeholder='Gedung Menara BCA' rows={3} className='w-full' />
            </div>
          </div>

          {/* Country and Province */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <div></div>
            <div className='grid grid-cols-2 gap-2 col-span-2'>
              <div className='flex items-center gap-2'>
                :
                <Form.Select
                  name='country'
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
                name='province'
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
                name='city'
                placeholder='Jakarta Selatan'
                options={[
                  { value: 'jakarta_selatan', label: 'Jakarta Selatan' },
                  { value: 'jakarta_pusat', label: 'Jakarta Pusat' },
                  { value: 'jakarta_utara', label: 'Jakarta Utara' },
                ]}
                className='w-full'
              />
              <Form.Select
                name='postal_code'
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
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Office Phone
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='office_phone_country'
                placeholder='Indonesia (+62)'
                options={[
                  { value: 'indonesia', label: 'Indonesia (+62)' },
                  { value: 'singapore', label: 'Singapore (+65)' },
                ]}
                className='w-full'
              />
              <Form.Input name='office_phone' placeholder='81312403065' className='w-full' />
            </div>
          </div>

          {/* Mobile Phone */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Mobile Phone
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='mobile_phone_country'
                placeholder='Indonesia (+62)'
                options={[
                  { value: 'indonesia', label: 'Indonesia (+62)' },
                  { value: 'singapore', label: 'Singapore (+65)' },
                ]}
                className='w-full'
              />
              <Form.Input name='mobile_phone' placeholder='81312403065' className='w-full' />
            </div>
          </div>

          {/* Email */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Email
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name='email_type'
                placeholder='Office'
                options={[
                  { value: 'office', label: 'Office' },
                  { value: 'personal', label: 'Personal' },
                ]}
                className='w-full'
              />
              <Form.Input name='email' placeholder='rey@bca.co.id' type='email' className='w-full' />
            </div>
          </div>

          {/* Website */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'>
              Website
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Input name='website' placeholder='bca.co.id' type='url' className='w-full' />
            </div>
          </div>
        </div>
      </FormAccordion>

      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button className='w-full max-w-40 btn-outline-brand btn-sm' type='button'>
          Skip
        </Form.Button>
        <Form.Button className='w-full max-w-40 btn-brand btn-sm' type='submit'>
          Next Step
        </Form.Button>
      </div>
    </Form>
  )
}

export default GeneralInformationStep
