import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import BillingAddressConfirmDialog from '@/components/ui/dialog/billingAddressConfirmDialog'

interface PICData {
  pic_name: string
  pic_type: string
  office_phone_country: string
  office_phone: string
  mobile_phone_country: string
  mobile_phone: string
  email_type: string
  email: string
}

interface PICInformationStepProps {
  initialValues?: any
  generalInformationData?: any // Add this to access company address data
  onSave: (data: any) => void
  onBack: () => void
  isLoading?: boolean
  isSubmitting?: boolean
}

const PICInformationStep = ({
  initialValues,
  generalInformationData,
  onSave,
  onBack,
  isLoading = false,
  isSubmitting = false,
}: PICInformationStepProps) => {
  const [picForms, setPicForms] = useState<number[]>([0]) // Array of form indices - default 1 PIC
  const [showBillingDialog, setShowBillingDialog] = useState(false)

  const form = useForm({
    defaultValues: {} as any,
  })

  useEffect(() => {
    if (initialValues?.pic_list) {
      const picList = initialValues.pic_list
      setPicForms(picList.map((_: any, index: number) => index))

      // Set form values for each PIC
      const formValues: any = {}
      picList.forEach((pic: PICData, index: number) => {
        formValues[`pic_${index}_name`] = pic.pic_name
        formValues[`pic_${index}_type`] = pic.pic_type
        formValues[`pic_${index}_office_phone_country`] = pic.office_phone_country
        formValues[`pic_${index}_office_phone`] = pic.office_phone
        formValues[`pic_${index}_mobile_phone_country`] = pic.mobile_phone_country
        formValues[`pic_${index}_mobile_phone`] = pic.mobile_phone
        formValues[`pic_${index}_email_type`] = pic.email_type
        formValues[`pic_${index}_email`] = pic.email
      })
      form.reset(formValues)
    } else {
      // Initialize first form with default values
      form.setValue('pic_0_name' as any, '')
      form.setValue('pic_0_type' as any, 'Main PIC')
      form.setValue('pic_0_office_phone_country' as any, 'Indonesia (+62)')
      form.setValue('pic_0_office_phone' as any, '')
      form.setValue('pic_0_mobile_phone_country' as any, 'Indonesia (+62)')
      form.setValue('pic_0_mobile_phone' as any, '')
      form.setValue('pic_0_email_type' as any, 'Office')
      form.setValue('pic_0_email' as any, '')
    }
  }, [initialValues, form])

  const handleAddPIC = () => {
    const newIndex = picForms.length
    setPicForms((prev) => [...prev, newIndex])

    // Add default values for new form
    form.setValue(`pic_${newIndex}_name` as any, '')
    form.setValue(`pic_${newIndex}_type` as any, 'Main PIC')
    form.setValue(`pic_${newIndex}_office_phone_country` as any, 'Indonesia (+62)')
    form.setValue(`pic_${newIndex}_office_phone` as any, '')
    form.setValue(`pic_${newIndex}_mobile_phone_country` as any, 'Indonesia (+62)')
    form.setValue(`pic_${newIndex}_mobile_phone` as any, '')
    form.setValue(`pic_${newIndex}_email_type` as any, 'Office')
    form.setValue(`pic_${newIndex}_email` as any, '')
  }

  const handleRemovePIC = (indexToRemove: number) => {
    if (picForms.length > 1) {
      setPicForms((prev) => prev.filter((_, i) => i !== indexToRemove))
    }
  }

  const preparePICData = () => {
    const formData = form.getValues() as any
    const picList: PICData[] = []

    picForms.forEach((_, index) => {
      const picData: PICData = {
        pic_name: formData[`pic_${index}_name`] || '',
        pic_type: formData[`pic_${index}_type`] || 'Main PIC',
        office_phone_country: formData[`pic_${index}_office_phone_country`] || 'Indonesia (+62)',
        office_phone: formData[`pic_${index}_office_phone`] || '',
        mobile_phone_country: formData[`pic_${index}_mobile_phone_country`] || 'Indonesia (+62)',
        mobile_phone: formData[`pic_${index}_mobile_phone`] || '',
        email_type: formData[`pic_${index}_email_type`] || 'Office',
        email: formData[`pic_${index}_email`] || '',
      }

      // Only add if pic has a name
      if (picData.pic_name.trim()) {
        picList.push(picData)
      }
    })

    return { pic_list: picList }
  }

  const handleNextStep = () => {
    setShowBillingDialog(true)
  }

  const handleBillingConfirm = (useCompanyData: boolean) => {
    const picData = preparePICData()

    if (useCompanyData && generalInformationData) {
      // Use company address data for billing
      const billingData = {
        billing_name: generalInformationData.company_name || '',
        address: generalInformationData.address || '',
        country: generalInformationData.country || 'Indonesia',
        province: generalInformationData.province || '',
        city: generalInformationData.city || '',
        postal_code: generalInformationData.postal_code || '',
        office_phone_country: generalInformationData.office_phone_country || 'Indonesia (+62)',
        office_phone: generalInformationData.office_phone || '',
        mobile_phone_country: generalInformationData.mobile_phone_country || 'Indonesia (+62)',
        mobile_phone: generalInformationData.mobile_phone || '',
        email_type: generalInformationData.email_type || 'Office',
        email: generalInformationData.email || '',
      }

      onSave({
        ...picData,
        useCompanyDataForBilling: true,
        billingData,
      })
    } else {
      // Don't pre-fill billing data
      onSave({
        ...picData,
        useCompanyDataForBilling: false,
      })
    }
  }

  const handleSubmit = () => {
    const picData = preparePICData()
    onSave(picData)
  }

  const renderPICForm = (formIndex: number, actualIndex: number) => (
    <div key={formIndex} className='border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0'>
      {/* Header with Remove Button */}
      {picForms.length > 1 && (
        <div className='flex justify-between items-center mb-4'>
          <h4 className='text-sm font-medium text-gray-700'>PIC {actualIndex + 1}</h4>
          <Button
            type='button'
            onClick={() => handleRemovePIC(actualIndex)}
            className='text-red-500 hover:text-red-700'
          >
            <Icons.X className='w-4 h-4' />
          </Button>
        </div>
      )}

      <div className='flex flex-col gap-4'>
        {/* PIC Name */}
        <div className='grid grid-cols-3 gap-4 items-center'>
          <Form.Label tooltip='Enter the name of the person in charge'>PIC Name</Form.Label>
          <div className='col-span-2 flex items-center gap-2'>
            : <Form.Input name={`pic_${formIndex}_name`} placeholder='Rey' className='w-full' />
          </div>
        </div>

        {/* PIC Type */}
        <div className='grid grid-cols-3 gap-4 items-center'>
          <Form.Label tooltip='Select the type of person in charge'>PIC Type</Form.Label>
          <div className='col-span-2 flex items-center gap-2'>
            :
            <Form.Select
              name={`pic_${formIndex}_type`}
              placeholder='Main PIC'
              options={[
                { value: 'main_pic', label: 'Main PIC' },
                { value: 'secondary_pic', label: 'Secondary PIC' },
                { value: 'technical_pic', label: 'Technical PIC' },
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
              name={`pic_${formIndex}_office_phone_country`}
              placeholder='Indonesia (+62)'
              options={[
                { value: 'indonesia', label: 'Indonesia (+62)' },
                { value: 'singapore', label: 'Singapore (+65)' },
              ]}
              className='w-full'
            />
            <Form.Input name={`pic_${formIndex}_office_phone`} placeholder='81312403065' className='w-full' />
          </div>
        </div>

        {/* Mobile Phone */}
        <div className='grid grid-cols-3 gap-4 items-center'>
          <Form.Label tooltip='Enter the mobile phone number'>Mobile Phone</Form.Label>
          <div className='col-span-2 flex items-center gap-2'>
            :
            <Form.Select
              name={`pic_${formIndex}_mobile_phone_country`}
              placeholder='Indonesia (+62)'
              options={[
                { value: 'indonesia', label: 'Indonesia (+62)' },
                { value: 'singapore', label: 'Singapore (+65)' },
              ]}
              className='w-full'
            />
            <Form.Input name={`pic_${formIndex}_mobile_phone`} placeholder='81312403065' className='w-full' />
          </div>
        </div>

        {/* Email */}
        <div className='grid grid-cols-3 gap-4 items-center'>
          <Form.Label tooltip='Enter the email address'>Email</Form.Label>
          <div className='col-span-2 flex items-center gap-2'>
            :
            <Form.Select
              name={`pic_${formIndex}_email_type`}
              placeholder='Office'
              options={[
                { value: 'office', label: 'Office' },
                { value: 'personal', label: 'Personal' },
              ]}
              className='w-full'
            />
            <Form.Input name={`pic_${formIndex}_email`} placeholder='rey@bca.co.id' type='email' className='w-full' />
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <Form form={form} onSave={handleAddPIC} isLoading={isLoading} isSubmitting={isSubmitting}>
        <FormAccordion title='Person in Charge Information'>
          <div className='flex flex-col gap-4'>
            {/* Render all PIC forms */}
            {picForms.map((formIndex, actualIndex) => renderPICForm(formIndex, actualIndex))}

            {/* Add More PIC Button */}
            <div className='flex justify-center mt-4'>
              <Button
                type='button'
                className='flex items-center gap-2 text-greyscale-6'
                onClick={handleAddPIC}
                icon={<Icons.Plus className='w-4 h-4' />}
              >
                Add More PIC
              </Button>
            </div>
          </div>
        </FormAccordion>

        <div className='flex items-center justify-center gap-3 mt-4'>
          <Button className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
            Back
          </Button>
          <Button className='w-full max-w-40 btn-outline-brand btn-sm' onClick={handleSubmit}>
            Skip and Save
          </Button>
          <Button className='w-full max-w-40 btn-brand btn-sm' onClick={handleNextStep}>
            Next Step
          </Button>
        </div>
      </Form>

      {/* Billing Address Confirmation Dialog */}
      <BillingAddressConfirmDialog
        isOpen={showBillingDialog}
        onClose={() => setShowBillingDialog(false)}
        onConfirm={handleBillingConfirm}
        disabled={isLoading || isSubmitting}
      />
    </>
  )
}

export default PICInformationStep
