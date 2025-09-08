import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const ManualForm = ({
  title,
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
}: {
  title: string
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
}) => {
  const form = useForm({
    defaultValues: {
      manual_name: '',
      description: '',
      attachment: null,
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
      <FormAccordion title={title}>
        <div className='flex flex-col gap-4'>
          {isEdit && <Form.Switch name='status' label='Status' tooltip='Enable or disable manual status' />}
          <Form.Input
            name='manual_name'
            label='Manual Name'
            placeholder='Enter Manual Name'
            tooltip='Name of the manual document'
          />
          <Form.Textarea
            name='description'
            label='Description'
            placeholder='Enter Description'
            tooltip='Detailed description of the manual'
          />
          <Form.Upload
            name='attachment'
            label='Attachment'
            accept={{ 'application/pdf': ['.pdf'] }}
            message='Click to browse or drag & drop\nMaximum file size 5 mb.'
            maxSize={5 * 1024 * 1024}
            tooltip='Upload PDF manual document'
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

export default ManualForm
