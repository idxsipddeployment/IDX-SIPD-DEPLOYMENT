import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const IncomeClassificationForm = ({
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
      income_classification_name: '',
      income_classification_status: false,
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
      <FormAccordion title='Income Classification Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='income_classification_name'
            label='Income Classification Name'
            placeholder='Enter Income Classification Name'
            tooltip='Name of the income classification'
          />
          <Form.Switch
            name='income_classification_status'
            label='Income Classification Status'
            tooltip='Enable or disable income classification'
          />
        </div>
      </FormAccordion>

      <div className='flex items-center justify-center gap-3 mt-6'>
        {canEdit && (
          <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
        )}
        {((!!initialValues && canEdit) || !initialValues) && (
          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default IncomeClassificationForm
