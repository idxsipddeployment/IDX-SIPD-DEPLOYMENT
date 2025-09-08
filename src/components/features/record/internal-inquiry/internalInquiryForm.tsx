import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const InternalInquiryForm = ({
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
      ticketNumber: '',
      picName: '',
      role: '',
      division: '',
      email: '',
      approvalEmail: '',
      submitDate: '',
      submitTime: '',
      messages: '',
      picIdx: '',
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
      <FormAccordion title='Internal Inquiry Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='ticketNumber'
            label='Ticket Number'
            placeholder='Ticket Number'
            tooltip='Unique ticket number for internal inquiry'
          />
          <Form.Input name='picName' label='PIC Name' placeholder='PIC Name' tooltip='Name of the person in charge' />
          <Form.Input name='role' label='Role' placeholder='Role' tooltip='Role of the person' />
          <Form.Input name='division' label='Division' placeholder='Division' tooltip='Division of the person' />
          <Form.Input name='email' label='Email' placeholder='Email' tooltip='Email address' />
          <Form.Input
            name='approvalEmail'
            label='Approval Email'
            placeholder='Approval Email'
            tooltip='Email for approval'
          />
          <Form.DateTime
            dateName='submitDate'
            timeName='submitTime'
            label='Submit Date'
            datePlaceholder='Submit Date'
            timePlaceholder='Submit Time'
            tooltip='Date and time when inquiry was submitted'
          />
          <Form.Textarea
            name='messages'
            label='Messages'
            rows={3}
            placeholder='Messages'
            tooltip='Internal inquiry messages'
          />
          <Form.Select
            name='picIdx'
            label='PIC IDX'
            placeholder='Choose PIC'
            options={[
              { label: 'Dimas Adhikoro', value: 'Dimas Adhikoro' },
              { label: 'Ananda Budi', value: 'Ananda Budi' },
            ]}
            tooltip='Select person in charge from IDX'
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

export default InternalInquiryForm
