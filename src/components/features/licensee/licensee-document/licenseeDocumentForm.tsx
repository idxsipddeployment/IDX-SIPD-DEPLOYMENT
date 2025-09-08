import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import PdfViewer from '@/components/ui/pdf/PdfViewer'

const LicenseeDocumentForm = ({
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
      document_name: '',
      licensee_name: '',
      type: '',
      folder: '',
      created_date: '',
      created_time: '',
      clas_status: '',
      status: '',
      file: null,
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
      <FormAccordion title='Document Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='document_name'
            label='Document Name'
            placeholder='Enter Document Name'
            tooltip='Name of the document'
          />
          <Form.Input
            name='licensee_name'
            label='Licensee Name'
            placeholder='Enter Licensee Name'
            tooltip='Name of the licensee'
          />
          <Form.Select
            name='type'
            label='Type'
            placeholder='Enter Type'
            options={[
              {
                label: 'Agreement',
                value: 'Agreement',
              },
            ]}
            tooltip='Type of document'
          />
          <Form.Select
            name='folder'
            label='Folder'
            placeholder='Enter Folder'
            options={[
              {
                label: 'Personal Document',
                value: 'Personal Document',
              },
              {
                label: 'Constitutive Document',
                value: 'Constitutive Document',
              },
              {
                label: 'Administration Document',
                value: 'Administration Document',
              },
              {
                label: 'Application Form',
                value: 'Application Form',
              },
            ]}
            tooltip='Folder where document is stored'
          />
          <Form.DateTime
            dateName='created_date'
            timeName='created_time'
            label='Created Date & Time'
            datePlaceholder='Select Date'
            timePlaceholder='Select Time'
            tooltip='Date and time when document was created'
          />
          <Form.Select
            name='clas_status'
            label='CLAS Status'
            placeholder='Choose CLAS Status'
            options={[
              {
                label: 'Under Review',
                value: 'Under Review',
              },
            ]}
            tooltip='CLAS system status'
          />
          <Form.Select
            name='status'
            label='Status'
            placeholder='Choose  Status'
            options={[
              {
                label: 'Active',
                value: 'Active',
              },
              {
                label: 'Deactivated',
                value: 'Deactivated',
              },
            ]}
            tooltip='Current status of document'
          />
          <Form.Upload
            name='file'
            label='File'
            accept={{ 'application/pdf': ['.pdf'] }}
            message='Click to browse or drag & drop\nMaximum file size 5 mb.'
            maxSize={5 * 1024 * 1024}
            tooltip='Upload document file'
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

export default LicenseeDocumentForm
