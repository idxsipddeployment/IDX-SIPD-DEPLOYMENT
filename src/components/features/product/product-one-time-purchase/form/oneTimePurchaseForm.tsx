import { useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'
import Form from '@/components/ui/form'
import FormTabs from '@/components/ui/tabs/formTabs'
import { Button } from '@/components/ui/button/button'
import OneTimePurchaseProductInformationForm from './oneTimePurchaseProductInformationForm'
import OneTimePurchaseProductFeeForm from './oneTimePurchaseProductFeeForm'
import OneTimePurchaseProductSummary from './oneTimePurchaseProductSummary'

interface OneTimePurchaseFormProps {
  onSave: () => void
  onCancel: () => void
  isLoading: boolean
  isSubmitting: boolean
  initialValues: any
  isEdit: boolean
}

const OneTimePurchaseForm = ({
  onSave,
  onCancel,
  isLoading,
  isSubmitting,
  initialValues,
  isEdit,
}: OneTimePurchaseFormProps) => {
  const form = useForm({
    defaultValues: initialValues,
  })
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues, form])

  const TABS = [
    {
      value: 'product-information',
      label: 'Product Information',
      status: step === 0 ? 'On Progress' : step > 0 ? 'Done' : 'Not Started',
      step: 1,
      content: <OneTimePurchaseProductInformationForm />,
    },
    {
      value: 'product-fee',
      label: 'Product Fee',
      status: step === 1 ? 'On Progress' : step > 1 ? 'Done' : 'Not Started',
      step: 2,
      content: <OneTimePurchaseProductFeeForm />,
    },
    {
      value: 'summary',
      label: 'Summary',
      status: step === 2 ? 'On Progress' : 'Not Started',
      step: 3,
      content: <OneTimePurchaseProductSummary />,
    },
  ]

  if (!isEdit) {
    return (
      <Form onSave={onSave} form={form} type='grid' isLoading={isLoading} isSubmitting={isSubmitting}>
        <OneTimePurchaseProductSummary />
      </Form>
    )
  }

  return (
    <Form onSave={onSave} form={form} type='grid' isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormTabs
        tabs={TABS}
        defaultValue={TABS[0].value}
        value={TABS[step].value}
        onValueChange={(val) => setStep(TABS.findIndex((tab) => tab.value === val))}
        className='w-full mt-4'
      />
      <div className='flex items-center justify-center gap-3 mt-8'>
        {step !== 0 && (
          <Button
            type='button'
            className='w-full max-w-64 btn-outline-greyscale btn-sm'
            onClick={() => setStep(step - 1)}
          >
            Back
          </Button>
        )}
        {step === TABS.length - 1 ? (
          <Button type='submit' className='w-full max-w-64 btn-brand btn-sm'>
            Save Product
          </Button>
        ) : (
          <Button type='button' className='w-full max-w-64 btn-brand btn-sm' onClick={() => setStep(step + 1)}>
            Next Step
          </Button>
        )}
        <Button type='button' className='w-full max-w-64 btn-outline-greyscale btn-sm' onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </Form>
  )
}

export default OneTimePurchaseForm
