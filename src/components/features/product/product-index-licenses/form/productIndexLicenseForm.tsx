import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import FormTabs from '@/components/ui/tabs/formTabs'
import { useEffect, useState } from 'react'
import ProductInformationForm from './productInformationForm'
import PartnershipInformationForm from './partnershipInformationForm'
import ProductFeeForm from './productFeeForm'
import ProductIndexLicenseSummary from './productIndexLicenseSummary'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'

const ProductIndexLicenseForm = ({ initialValues }: { initialValues?: any }) => {
  const router = useRouter()
  const { id } = router.query
  const [step, setStep] = useState(0)

  const form = useForm({
    defaultValues: {
      index_name: '',
      index_type: '',
      index_classification: '',
      index_launch_date: '',
      company_type: [],
      terms_conditions: '',
      partnership: '',
      active_fund: false,
      passive_fund: false,
    },
  })

  const handleSaveProduct = (data: any) => {
    console.log(data)
  }

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

  const TABS = [
    {
      value: 'product-info',
      label: 'Product Information',
      status: 'Not Started',
      step: 1,
      content: <ProductInformationForm />,
    },
    {
      value: 'partnership-info',
      label: 'Partnership Information',
      status: 'Not Started',
      step: 2,
      content: <PartnershipInformationForm form={form} />,
    },
    {
      value: 'product-fee',
      label: 'Product Fee',
      status: 'Not Started',
      step: 3,
      content: <ProductFeeForm form={form} />,
    },
    {
      value: 'summary',
      label: 'Summary',
      status: 'Not Started',
      step: 4,
      content: <ProductIndexLicenseSummary form={form} />,
    },
  ]

  return (
    <DetailCard
      title={initialValues ? 'Edit Product' : 'Add New Product'}
      icon={<Icons.AssignmentAdd className='text-brand' />}
    >
      <Form onSave={handleSaveProduct} form={form} type='grid' isLoading={false} isSubmitting={false}>
        <FormTabs
          tabs={TABS}
          defaultValue={TABS[0].value}
          value={TABS[step].value}
          onValueChange={(val) => setStep(TABS.findIndex((tab) => tab.value === val))}
          className='w-full mt-4'
        />
        <div className='flex items-center justify-center gap-3'>
          {(step !== 0 || initialValues) && (
            <Form.Button
              type='button'
              className='w-full max-w-64 btn-outline-greyscale btn-sm'
              onClick={() => {
                if (step === 0 && initialValues) {
                  router.push(`/product/product-index-license/${id}`)
                } else {
                  setStep(step - 1)
                }
              }}
            >
              Back
            </Form.Button>
          )}
          {step === TABS.length - 1 ? (
            <Form.Button type='submit' className='w-full max-w-64 btn-brand btn-sm'>
              Save Product
            </Form.Button>
          ) : (
            <Form.Button type='button' className='w-full max-w-64 btn-brand btn-sm' onClick={() => setStep(step + 1)}>
              Next Step
            </Form.Button>
          )}
        </div>
      </Form>
    </DetailCard>
  )
}

export default ProductIndexLicenseForm
