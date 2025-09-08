import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormTabs from '@/components/ui/tabs/formTabs'
import { Button } from '@/components/ui/button/button'
import CustomProductInformationForm from '@/components/features/product/product-data/custom-product/form/customProductInformationForm'
import CustomProductFeeForm from '@/components/features/product/product-data/custom-product/form/customProductFeeForm'
import CustomProductSummary from '@/components/features/product/product-data/custom-product/form/customProductSummary'

const AddCustomProduct = ({ isEdit, initialValues }: { isEdit?: boolean; initialValues?: any }) => {
  const form = useForm({
    defaultValues: {
      product_name: '',
      product_parent: '',
      usage_purpose: '',
      intended_use: [],
      product_launch_date: '',
      licensee: [],
      main_connection_fee_idr: '',
      main_connection_fee_usd: '',
      additional_connection_fee_idr: '',
      additional_connection_fee_usd: '',
    },
  })
  const [step, setStep] = useState(0)

  const TABS = [
    {
      value: 'product-information',
      label: 'Product Information',
      status: step === 0 ? 'On Progress' : step > 0 ? 'Done' : 'Not Started',
      step: 1,
      content: <CustomProductInformationForm form={form} />,
    },
    {
      value: 'product-fee',
      label: 'Product Fee',
      status: step === 1 ? 'On Progress' : step > 1 ? 'Done' : 'Not Started',
      step: 2,
      content: <CustomProductFeeForm form={form} />,
    },
    {
      value: 'summary',
      label: 'Summary',
      status: step === 2 ? 'On Progress' : 'Not Started',
      step: 3,
      content: <CustomProductSummary form={form} />,
    },
  ]

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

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
        </div>
      </Form>
    </DetailCard>
  )
}

AddCustomProduct.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default AddCustomProduct
