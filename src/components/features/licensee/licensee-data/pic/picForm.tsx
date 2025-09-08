import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const PICForm = ({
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
      pic_name: '',
      pic_position: '',
      pic_type: '',
      pic_address: '',
      pic_email: '',
      pic_office_phone: '',
      pic_mobile_phone: '',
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
            name='pic_name'
            label='PIC Name'
            placeholder='Enter PIC Name'
            tooltip='Name of the person in charge'
          />
          <Form.Input
            name='pic_position'
            label='PIC Position'
            placeholder='Enter PIC Position'
            tooltip='Position of the person in charge'
          />
          <Form.Input
            name='pic_type'
            label='PIC Type'
            placeholder='Enter PIC Type'
            tooltip='Type of person in charge'
          />
          <Form.Textarea
            name='pic_address'
            label='PIC Address'
            placeholder='Enter PIC Address'
            tooltip='Address of the person in charge'
          />
          <Form.Input
            name='pic_email'
            label='PIC Email'
            placeholder='Enter PIC Email'
            tooltip='Email of the person in charge'
          />
          <Form.Input
            name='pic_office_phone'
            label='PIC Office Phone'
            placeholder='Enter PIC Office Phone'
            tooltip='Office phone of the person in charge'
          />
          <Form.Input
            name='pic_mobile_phone'
            label='PIC MobilePhone'
            placeholder='Enter PIC MobilePhone'
            tooltip='Mobile phone of the person in charge'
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

export default PICForm
