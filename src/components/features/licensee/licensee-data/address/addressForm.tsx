import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const AddressForm = ({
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
      invoice_name: '',
      invoice_address: '',
      office_phone: '',
      mobile_phone: '',
      npwp_number: '',
      npwp_address: '',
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
      <FormAccordion title='Invoicing Address Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='invoice_name'
            label='Invoice Name'
            placeholder='Enter Invoice Name'
            tooltip='Name for invoicing purposes'
          />
          <Form.Textarea
            name='invoice_address'
            label='Invoice Address'
            placeholder='Enter Invoice Address'
            tooltip='Address for invoice delivery'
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
        </div>
      </FormAccordion>
      <FormAccordion title='NPWP Address Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='npwp_number'
            label='NPWP Number'
            placeholder='Enter NPWP Number'
            tooltip='Tax identification number'
          />
          <Form.Textarea
            name='npwp_address'
            label='NPWP Address'
            placeholder='Enter NPWP Address'
            tooltip='Address for tax purposes'
          />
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

export default AddressForm
