import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import TierTable from './tierTable'

const IntendedUseForm = ({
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
      usage_purpose_detail: '',
      intended_use_name: '',
      intended_use_status: false,
      price_configuration: false,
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
    <FormAccordion title='Intended Use Information'>
      <Form
        onSave={onSave}
        form={form}
        type='grid'
        disabled={!canEdit}
        isLoading={isLoading}
        isSubmitting={isSubmitting}
      >
        <Form.Input
          name='usage_purpose_detail'
          label='Usage Purpose Detail'
          placeholder='Enter Usage Purpose Detail'
          tooltip='Detailed description of usage purpose'
        />
        <Form.Input
          name='intended_use_name'
          label='Intended Use Name'
          placeholder='Enter Intended Use Name'
          tooltip='Name of the intended use'
        />
        <Form.Switch name='intended_use_status' label='Intended Use Status' tooltip='Enable or disable intended use' />
        {initialValues && <TierTable />}
        <Form.Switch
          name='price_configuration'
          label='Price Configuration'
          tooltip='Enable or disable price configuration'
        />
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

export default IntendedUseForm
