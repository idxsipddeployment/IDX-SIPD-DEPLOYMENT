import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const AddUserEmailForm = ({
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
      companyName: '',
      picName: '',
      picRole: '',
      picEmail: '',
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
      <FormAccordion title='User Email Database Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='companyName'
            label='Company Name'
            placeholder='Company Name'
            tooltip='Name of the company'
          />
          <Form.Input name='picName' label='PIC Name' placeholder='PIC Name' tooltip='Name of the person in charge' />
          <Form.Input name='picRole' label='PIC Role' placeholder='PIC Role' tooltip='Role of the person in charge' />
          <Form.Input
            name='picEmail'
            label='PIC Email'
            placeholder='PIC Email'
            tooltip='Email of the person in charge'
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

export default AddUserEmailForm
