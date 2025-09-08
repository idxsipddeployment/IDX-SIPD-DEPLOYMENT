import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import UsagePurposeIntendedUseTable from './usagePurposeIntendedUseTable'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const UsagePurposeForm = ({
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
      usage_purpose_name: '',
      usage_purpose_status: false,
      data_source_status: false,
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
    <FormAccordion title='Usage Purpose Information'>
      <Form
        onSave={() => {}}
        form={form}
        type='grid'
        disabled={!canEdit}
        isLoading={isLoading}
        isSubmitting={isSubmitting}
      >
        <Form.Input
          name='usage_purpose_name'
          label='Usage Purpose Name'
          placeholder='Enter Usage Purpose Name'
          tooltip='Name of the usage purpose'
        />
        <Form.Switch
          name='usage_purpose_status'
          label='Usage Purpose Status'
          tooltip='Enable or disable usage purpose'
        />
        {initialValues && <UsagePurposeIntendedUseTable />}
        <Form.Switch name='data_source_status' label='Data Source Status' tooltip='Enable or disable data source' />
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

export default UsagePurposeForm
