import FormAccordion from '@/components/ui/accordion/formAccordion'
import Form from '@/components/ui/form'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'

const OnDemandForm = ({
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
  const form = useForm({ defaultValues: { max_price: { idr: '1.500.000', usd: '100' } } })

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
    <Form form={form} onSave={() => {}} type='grid' isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='On Demand Price Information'>
        <Form.MultipleCurrency
          name='max_price'
          label='Maximum On Demand Product Price'
          currencies={['IDR', 'USD']}
          disabled={!isEdit}
          tooltip='Maximum price for on-demand products in multiple currencies'
        />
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
      </FormAccordion>
    </Form>
  )
}

export default OnDemandForm
