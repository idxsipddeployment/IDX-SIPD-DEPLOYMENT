import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const DistributionMethodForm = ({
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
      distribution_method_name: '',
      distribution_method_status: false,
      discount_status: false,
      discount_type: 'Percentage',
      discount_amount: '',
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

  const discountStatus = form.watch('discount_status')

  return (
    <Form onSave={onSave} form={form} type='grid' disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Distribution Method Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='distribution_method_name'
            label='Distribution Method Name'
            placeholder='Enter Distribution Method Name'
            tooltip='Name of the distribution method'
          />
          <Form.Switch
            name='distribution_method_status'
            label='Distribution Method Status'
            tooltip='Enable or disable distribution method'
          />
        </div>
      </FormAccordion>

      <FormAccordion title='Discount'>
        <div className='flex flex-col gap-4'>
          <Form.Switch name='discount_status' label='Discount Status' tooltip='Enable or disable discount' />
          {discountStatus && (
            <>
              <Form.Select
                name='discount_type'
                label='Discount Type'
                placeholder='Select Discount Type'
                tooltip='Type of discount (Percentage or Fixed Amount)'
                options={[
                  { label: 'Percentage', value: 'Percentage' },
                  { label: 'Fixed Amount', value: 'Fixed Amount' },
                ]}
              />
              <Form.Input
                name='discount_amount'
                label='Discount Amount'
                placeholder={form.watch('discount_type') === 'Percentage' ? '20%' : 'Enter Amount'}
                tooltip='Amount of discount to apply'
              />
            </>
          )}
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

export default DistributionMethodForm
