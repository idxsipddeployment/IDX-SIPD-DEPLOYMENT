import { useForm } from 'react-hook-form'
import { useState } from 'react'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormTabs from '@/components/ui/tabs/formTabs'
import { Button } from '@/components/ui/button/button'
import OneTimePurchaseProductInformationForm from '@/components/features/product/product-one-time-purchase/form/oneTimePurchaseProductInformationForm'
import OneTimePurchaseProductFeeForm from '@/components/features/product/product-one-time-purchase/form/oneTimePurchaseProductFeeForm'
import OneTimePurchaseProductSummary from '@/components/features/product/product-one-time-purchase/form/oneTimePurchaseProductSummary'
import { useRouter } from 'next/router'

const AddOneTimePurchaseProduct = (
  { isEdit, initialValues }: { isEdit?: boolean; initialValues?: any } = { isEdit: false, initialValues: {} },
) => {
  const router = useRouter()
  const { id } = router.query
  const form = useForm({
    defaultValues: initialValues || {
      product_name: '',
      product_classification: '',
      data_type: '',
      terms_conditions: '',
      product_description: '',
      product_status: false,
      product_launch_date: '',
      licensee: [],
      cell_number: '',
      recommended_price_idr: '',
      recommended_price_usd: '',
      maximum_product_price_idr: '',
      maximum_product_price_usd: '',
      product_price_idr: '',
      product_price_usd: '',
      discount_type: '',
      discount_amount_idr: '',
      discount_amount_usd: '',
      final_product_price_idr: '',
      final_product_price_usd: '',
    },
  })
  const [step, setStep] = useState(0)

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

  return (
    <DetailCard
      title={isEdit ? 'Edit Product' : 'Add New Product'}
      icon={<Icons.AssignmentAdd className='text-brand' />}
    >
      <Form onSave={() => {}} form={form} type='grid' isLoading={false} isSubmitting={false}>
        <FormTabs
          tabs={TABS}
          defaultValue={TABS[0].value}
          value={TABS[step].value}
          onValueChange={(val) => setStep(TABS.findIndex((tab) => tab.value === val))}
          className='w-full mt-4'
        />
        <div className='flex items-center justify-center gap-3 mt-8'>
          {(step !== 0 || initialValues) && (
            <Form.Button
              type='button'
              className='w-full max-w-64 btn-outline-greyscale btn-sm'
              onClick={() => {
                if (step === 0 && initialValues) {
                  router.push(`/product/product-one-time-purchase/${id}`)
                } else {
                  setStep(step - 1)
                }
              }}
            >
              Back
            </Form.Button>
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
        </div>
      </Form>
    </DetailCard>
  )
}

export default AddOneTimePurchaseProduct
