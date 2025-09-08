import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import PdfViewer from '@/components/ui/pdf/PdfViewer'

const ApprovalRecordForm = ({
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
      company: '',
      picName: '',
      position: '',
      picPhone: '',
      email: '',
      approvalType: '',
      period: '',
      dataSource: '',
      submitDate: '',
      submitTime: '',
      letterFile: '',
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
      <FormAccordion title='Approval Record Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='ticketNumber'
            label='Ticket Number'
            placeholder='Enter Ticket Number'
            tooltip='Unique ticket number for approval'
          />
          <Form.Input name='company' label='Company' placeholder='Enter Company' tooltip='Name of the company' />
          <Form.Input
            name='picName'
            label='PIC Name'
            placeholder='Enter PIC Name'
            tooltip='Name of the person in charge'
          />
          <Form.Input
            name='position'
            label='Position'
            placeholder='Enter Position'
            tooltip='Position of the person in charge'
          />
          <Form.Input
            name='picPhone'
            label='PIC Phone Number'
            placeholder='Enter PIC Phone Number'
            tooltip='Phone number of the person in charge'
          />
          <Form.Input name='email' label='Email' placeholder='Enter Email' tooltip='Email address' />
          <Form.Input
            name='approvalType'
            label='Approval Type'
            placeholder='Enter Approval Type'
            tooltip='Type of approval request'
          />
          <Form.Input name='period' label='Period' placeholder='Enter Period' tooltip='Period for approval' />
          <Form.Input name='dataSource' label='Data Source' placeholder='Enter Data Source' tooltip='Source of data' />
          <Form.DateTime
            dateName='submitDate'
            timeName='submitTime'
            label='Submit Date'
            datePlaceholder='Enter Submit Date'
            timePlaceholder='Enter Submit Time'
            tooltip='Date and time when request was submitted'
          />
          <Form.Select
            name='picIdx'
            label='PIC'
            placeholder='Select PIC'
            options={[
              {
                label: 'Dimas',
                value: 'Dimas',
              },
              {
                label: 'Budi',
                value: 'Budi',
              },
            ]}
            tooltip='Select person in charge'
          />
          {!canEdit && <PdfViewer file='/Lorem_ipsum.pdf' />}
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

export default ApprovalRecordForm
