import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo, useState } from 'react'
import PdfViewer from '@/components/ui/pdf/PdfViewer'

const TermsConditionsForm = ({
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
  const form = useForm({ defaultValues: { name: '', status: false, file: null } })
  const [numPages, setNumPages] = useState<number>(1)
  const [pageNumber, setPageNumber] = useState<number>(1)

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues, form])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  return (
    <Form form={form} onSave={onSave} disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting} type='grid'>
      <FormAccordion title='Terms & Conditions Information'>
        <div className='flex flex-col gap-6 p-4'>
          <Form.Input
            name='terms_conditions_name'
            label='Terms & Conditions Name'
            placeholder='Enter Terms & Conditions Name'
            tooltip='Name of the terms and conditions'
          />
          <Form.Switch
            name='terms_conditions_status'
            label='Terms & Conditions Status'
            tooltip='Enable or disable terms and conditions'
          />
          <Form.Upload name='file' label='Terms & Conditions File' tooltip='Upload terms and conditions document' />
          {initialValues && !isEdit && <PdfViewer file='/Lorem_ipsum.pdf' />}
        </div>
      </FormAccordion>
      <div className='flex items-center justify-center gap-3 mt-6'>
        {canEdit && (
          <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
        )}
        {((!!initialValues && canEdit) || !initialValues) && (
          <Form.Button className='w-full max-w-64 btn-brand btn-sm' type='submit' onClick={form.handleSubmit(onSave)}>
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default TermsConditionsForm
