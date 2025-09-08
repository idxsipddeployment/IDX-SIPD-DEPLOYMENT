import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const ConstitutiveCLASForm = ({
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
      licensee_domicile: '',
      constitutive_document_status: false,
      send_to_clas: false,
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
      <FormAccordion title='Constitutive Document Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='licensee_domicile'
            label='Licensee Domicile'
            placeholder='Enter Licensee Domicile'
            tooltip='Domicile location of the licensee'
          />
          <Form.Switch
            name='constitutive_document_status'
            label='Constitutive Document Status'
            tooltip='Enable or disable constitutive document'
          />
          <Form.Switch name='send_to_clas' label='Send to CLAS' tooltip='Send document to CLAS system' />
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

export default ConstitutiveCLASForm
