import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo } from 'react'

const MarketEquityForm = ({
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
  const form = useForm({ defaultValues: { market_category: '', price: { idr: '', usd: '' } } })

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
      <FormAccordion title='Market Data Log Information'>
        <div className='flex flex-col gap-6 p-4'>
          <Form.Input name='market_category' label='Market Category' tooltip='Category of the market data' />
          <Form.MultipleCurrency name='price' label='Price' currencies={['IDR', 'USD']} tooltip='Price in multiple currencies' />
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

export default MarketEquityForm
