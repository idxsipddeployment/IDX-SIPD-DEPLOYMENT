import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const LicenseeDataForm = ({
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
}: {
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
}) => {
  const form = useForm({
    defaultValues: {
      licensee_name: '',
      email: '',
      account_type: '',
      company_type: '',
      domicile: '',
      licensee_address: '',
      office_phone: '',
      mobile_phone: '',
      website: '',
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  return (
    <Form onSave={onSave} form={form} type='grid' disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Licensee Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='licensee_name'
            label='Licensee Name'
            placeholder='Enter Licensee Name'
            tooltip='Name of the licensee company'
          />
          <Form.Input name='email' label='Email' placeholder='Enter Email' tooltip='Primary email address' />
          <Form.Select
            name='account_type'
            label='Account Type'
            placeholder='Choose Account Type'
            options={[
              {
                label: 'Company',
                value: 'Company',
              },
            ]}
            tooltip='Type of account for the licensee'
          />
          <Form.Select
            name='company_type'
            label='Company Type'
            placeholder='Choose Company Type'
            options={[
              {
                label: 'Bank',
                value: 'Bank',
              },
            ]}
            tooltip='Type of company business'
          />
          <Form.Input
            name='domicile'
            label='Domicile'
            placeholder='Enter Domicile'
            tooltip='Company domicile location'
          />
          <Form.Textarea
            name='licensee_address'
            label='Licensee Address'
            placeholder='Enter Licensee Address'
            tooltip='Complete address of the licensee'
          />
          <Form.Input
            name='office_phone'
            label='Office Phone'
            placeholder='Enter Office Phone'
            tooltip='Office phone number'
          />
          <Form.Input
            name='mobile_phone'
            label='Mobile Phone'
            placeholder='Enter Mobile Phone'
            tooltip='Mobile phone number'
          />
          <Form.Input name='website' label='Website' placeholder='Enter Website' tooltip='Company website URL' />
        </div>
      </FormAccordion>
      {((!!initialValues && canEdit) || !initialValues) && (
        <div className='flex items-center justify-center gap-3 mt-6'>
          {canEdit && (
            <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
              {GLOBAL_PLACEHOLDER.CANCEL}
            </Form.Button>
          )}

          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        </div>
      )}
    </Form>
  )
}

export default LicenseeDataForm
