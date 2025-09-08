import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const TierForm = ({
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
      tier_name: '',
      description: '',
      tier_status: false,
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
    <FormAccordion title='Tier Information'>
      <Form
        onSave={onSave}
        form={form}
        type='grid'
        disabled={!canEdit}
        isLoading={isLoading}
        isSubmitting={isSubmitting}
      >
        <Form.Input name='tier_name' label='Tier Name' placeholder='Enter Tier Name' tooltip='Name of the tier' />
        <Form.Input
          name='description'
          label='Description'
          placeholder='Enter Description'
          tooltip='Description of the tier'
        />
        <Form.Switch name='tier_status' label='Tier Status' tooltip='Enable or disable tier' />
        <div className='flex items-center justify-center gap-3 mt-4'>
          {canEdit && (
            <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
              {GLOBAL_PLACEHOLDER.CANCEL}
            </Form.Button>
          )}
          {((!!initialValues && canEdit) || !initialValues) && (
            <Form.Button className='w-full max-w-64 btn-brand btn-sm' type='submit' form='general-information-form'>
              {GLOBAL_PLACEHOLDER.SAVE_DATA}
            </Form.Button>
          )}
        </div>
      </Form>
    </FormAccordion>
  )
}

export default TierForm
