import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormTabs from '@/components/ui/tabs/formTabs'
import { Button } from '@/components/ui/button/button'
import ProductPurposeForm from '@/components/features/product/product-data/form/productPurposeForm'
import ProductInformationForm from '@/components/features/product/product-data/form/productInformationForm'
import ProductDataSummary from '@/components/features/product/product-data/form/productDataSummary'
import ProductFee from '@/components/features/product/product-data/form/productFee'
import { useRouter } from 'next/router'

const AddProductData = ({ isEdit, initialValues }: { isEdit?: boolean; initialValues?: any }) => {
  const router = useRouter()
  const { id } = router.query

  const form = useForm({
    defaultValues: initialValues || {
      product_name: '',
      usage_purpose: '',
      intended_use: [],
      product_launch_date: '',
      distribution_method: '',
      time_of_distribution: '',
      market_category: '',
      company_type: [],
      income_classification: '',
      licensee_domicile: '',
      account_type: '',
      usage_rights: '',
      data_idx: false,
      data_provided: [],
      sample_file: null,
      terms_conditions: '',
      product_description: '',
      // Fee fields...
      custom_fee_group: false,
      main_connection_fee_idr_group: '',
      main_connection_fee_usd_group: '',
      additional_connection_fee_idr_group: '',
      additional_connection_fee_usd_group: '',
      custom_fee_nongroup: false,
      main_connection_fee_idr_nongroup: '',
      main_connection_fee_usd_nongroup: '',
      additional_connection_fee_idr_nongroup: '',
      additional_connection_fee_usd_nongroup: '',
      custom_fee_group_vendor: false,
      main_connection_fee_idr_group_vendor: '',
      main_connection_fee_usd_group_vendor: '',
      additional_connection_fee_idr_group_vendor: '',
      additional_connection_fee_usd_group_vendor: '',
      custom_fee_nongroup_vendor: false,
      main_connection_fee_idr_nongroup_vendor: '',
      main_connection_fee_usd_nongroup_vendor: '',
      additional_connection_fee_idr_nongroup_vendor: '',
      additional_connection_fee_usd_nongroup_vendor: '',
    },
  })
  const [step, setStep] = useState(0)

  const TABS = [
    {
      value: 'product-purpose',
      label: 'Product Purpose',
      status: 'Not Started',
      step: 1,
      content: <ProductPurposeForm form={form} />,
    },
    {
      value: 'product-information',
      label: 'Product Information',
      status: 'Not Started',
      step: 2,
      content: <ProductInformationForm form={form} />,
    },
    {
      value: 'product-fee',
      label: 'Product Fee',
      status: 'Not Started',
      step: 3,
      content: <ProductFee form={form} />,
    },
    {
      value: 'summary',
      label: 'Summary',
      status: 'Not Started',
      step: 4,
      content: <ProductDataSummary form={form} />,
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
          {(step !== 0 || initialValues) && (
            <Form.Button
              type='button'
              className='w-full max-w-64 btn-outline-greyscale btn-sm'
              onClick={() => {
                if (step === 0 && initialValues) {
                  router.push(`/product/product-data/${id}`)
                } else {
                  setStep(step - 1)
                }
              }}
            >
              Back
            </Form.Button>
          )}
          {step == TABS.length - 1 ? (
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

export default AddProductData
