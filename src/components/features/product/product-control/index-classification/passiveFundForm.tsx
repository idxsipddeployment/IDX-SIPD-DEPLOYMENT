import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const TierFormSection = ({ tierNumber, disabled }: { tierNumber: number; disabled?: boolean }) => {
  const tierFieldName = `tier_${tierNumber}`
  return (
    <div className='flex flex-col gap-4'>
      <div className='plabs-title-medium-16 text-brand border border-greyscale-3 bg-greyscale-0.5 px-3 py-2 rounded-sm'>{`Tier ${tierNumber}`}</div>
      <Form.MultipleCurrency
        name={`${tierFieldName}.min_aum`}
        label='Minimum AUM Value'
        currencies={['IDR', 'USD']}
        disabled={disabled}
        placeholder='0'
        tooltip='Minimum Assets Under Management value'
      />
      <Form.MultipleCurrency
        name={`${tierFieldName}.max_aum`}
        label='Maximum AUM Value'
        currencies={['IDR', 'USD']}
        disabled={disabled}
        placeholder='0'
        tooltip='Maximum Assets Under Management value'
      />
      <Form.MultipleNumber
        name={`${tierFieldName}.bps`}
        label='Bps'
        placeholders={['0', '0']}
        disabled={disabled}
        inputClassName='text-right'
        tooltip='Basis points for fee calculation'
      />
      <Form.MultipleCurrency
        name={`${tierFieldName}.min_fee`}
        label='Minimum Fee'
        currencies={['IDR', 'USD']}
        disabled={disabled}
        placeholder='0'
        tooltip='Minimum fee in multiple currencies'
      />
      <Form.MultipleCurrency
        name={`${tierFieldName}.max_fee`}
        label='Maximum Fee'
        currencies={['IDR', 'USD']}
        disabled={disabled}
        placeholder='0'
        tooltip='Maximum fee in multiple currencies'
      />
    </div>
  )
}

const PassiveFundForm = ({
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
      index_classification_name: '',
      licensee_domicile: '',
      tier_1: {},
      tier_2: {},
      tier_3: {},
      status: false,
    },
  })

  useEffect(() => {
    if (initialValues) {
      const flattenedTiers = (initialValues.tiers || []).reduce((acc: any, tierData: any, index: number) => {
        const tierKey = `tier_${index + 1}`
        acc[tierKey] = {
          min_aum: tierData.min_aum,
          max_aum: tierData.max_aum,
          bps: {
            value_0: tierData.bps?.[0] ?? '',
            value_1: tierData.bps?.[1] ?? '',
          },
          min_fee: tierData.min_fee,
          max_fee: tierData.max_fee,
        }
        return acc
      }, {})

      form.reset({
        index_classification_name: initialValues.index_classification_name,
        licensee_domicile: initialValues.licensee_domicile,
        ...flattenedTiers,
        status: initialValues.status,
      })
    }
  }, [initialValues, form])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  const handleSave = (data: any) => {
    const submissionData = { ...data }
    for (let i = 1; i <= 3; i++) {
      const tierKey = `tier_${i}`
      if (submissionData[tierKey] && submissionData[tierKey].bps && typeof submissionData[tierKey].bps === 'object') {
        submissionData[tierKey].bps = [
          submissionData[tierKey].bps.value_0 ?? '',
          submissionData[tierKey].bps.value_1 ?? '',
        ]
      }
    }
    onSave(submissionData)
  }

  return (
    <Form
      onSave={handleSave}
      form={form}
      type='grid'
      disabled={!canEdit}
      isLoading={isLoading}
      isSubmitting={isSubmitting}
    >
      <FormAccordion title='Passive Fund Information'>
        <div className='flex flex-col gap-6 p-6'>
          <Form.Input
            name='index_classification_name'
            label='Index Classification Name'
            placeholder='Enter Index Classification Name'
            tooltip='Name of the index classification'
          />
          <Form.Input
            name='licensee_domicile'
            label='Licensee Domicile'
            placeholder='Enter Licensee Domicile'
            tooltip='Domicile of the licensee'
          />

          <TierFormSection tierNumber={1} disabled={!canEdit} />
          <TierFormSection tierNumber={2} disabled={!canEdit} />
          <TierFormSection tierNumber={3} disabled={!canEdit} />

          <Form.Switch
            name='status'
            label='Index Classification Status'
            tooltip='Enable or disable index classification'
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
            onClick={() => form.handleSubmit(handleSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default PassiveFundForm
