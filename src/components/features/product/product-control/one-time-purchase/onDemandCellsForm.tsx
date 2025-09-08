import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo } from 'react'

const OnDemandCellsForm = ({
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
      tier: '',
      cells_number: { from: '', to: '' },
      price_per_cells: { idr: '', usd: '' },
      processing_fee_auto: { idr: '', usd: '' },
      processing_fee_manual: { idr: '', usd: '' },
      tier_multiplier: '',
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset({
        ...initialValues,
        cells_number: {
          value_0: initialValues.cells_number.from,
          value_1: initialValues.cells_number.to,
        },
      })
    }
  }, [initialValues, form])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  const handleSave = (data: any) => {
    const submissionData = {
      ...data,
      cells_number: {
        from: data.cells_number.value_0,
        to: data.cells_number.value_1,
      },
    }
    onSave(submissionData)
  }

  return (
    <Form
      form={form}
      onSave={handleSave}
      disabled={!canEdit}
      isLoading={isLoading}
      isSubmitting={isSubmitting}
      type='grid'
    >
      <FormAccordion title='Cells Price Information'>
        <div className='flex flex-col gap-6 p-4'>
          <Form.Input name='tier' label='Tier' disabled tooltip='Tier level' />
          <Form.MultipleNumber
            name='cells_number'
            label='Cells Number'
            placeholders={['', '']}
            tooltip='Number of cells in a range'
          />
          <Form.MultipleCurrency
            name='price_per_cells'
            label='Price per Cells'
            currencies={['IDR', 'USD']}
            tooltip='Price per cell in multiple currencies'
          />
          <Form.MultipleCurrency
            name='processing_fee_auto'
            label='Processing Fee (Automatic)'
            currencies={['IDR', 'USD']}
            tooltip='Automatic processing fee in multiple currencies'
          />
          <Form.MultipleCurrency
            name='processing_fee_manual'
            label='Processing Fee (Manual)'
            currencies={['IDR', 'USD']}
            tooltip='Manual processing fee in multiple currencies'
          />
          <Form.Input name='tier_multiplier' label='Tier Multiplier' tooltip='Multiplier for tier pricing' />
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
            onClick={form.handleSubmit(handleSave)}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default OnDemandCellsForm
