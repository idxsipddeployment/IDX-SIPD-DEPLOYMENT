import { useState } from 'react'
import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import FormTabs from '@/components/ui/tabs/formTabs'
import ProductDetailsStep from '@/components/features/portal/product/product-one-time-purchase/steps/productDetailsStep'
import OrderSummaryStep from '@/components/features/portal/product/product-one-time-purchase/steps/orderSummaryStep'
import PurchaseApprovalStep from '@/components/features/portal/product/product-one-time-purchase/steps/purchaseApprovalStep'
import CardBorder from '@/components/ui/card/cardBorder'

const Page = () => {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [purchaseData, setPurchaseData] = useState<any>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleStepSave = async (stepData: any) => {
    setIsSubmitting(true)

    try {
      // Save current step data
      const updatedData = {
        ...purchaseData,
        [`step_${step + 1}`]: stepData,
      }
      setPurchaseData(updatedData)

      // Move to next step or complete purchase
      if (step < 2) {
        setStep((prev) => prev + 1)
      } else {
        // Complete purchase - step 3 is just approval/completion
        console.log('Completing purchase:', updatedData)

        // TODO: Call API to submit purchase
        // await submitPurchase(updatedData)

        // Move to final step to show completion
        setStep(2)
      }
    } catch (error) {
      console.error('Error saving step:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStepBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1)
    }
  }

  const handleCancel = () => {
    router.push('/portal/product/product-one-time-purchase/idx-equity-derivative-log')
  }

  const handleComplete = () => {
    router.push('/portal/product/product-one-time-purchase')
  }

  const tabs = [
    {
      value: 'product-details',
      label: 'Product Details',
      status: step > 0 ? 'Done' : 'Not Started',
      step: 1,
      content: (
        <ProductDetailsStep
          initialValues={purchaseData.step_1}
          onSave={handleStepSave}
          onCancel={handleCancel}
          isLoading={false}
          isSubmitting={isSubmitting}
        />
      ),
    },
    {
      value: 'order-summary',
      label: 'Order Summary',
      status: step > 1 ? 'Done' : step === 1 ? 'On Progress' : 'Not Started',
      step: 2,
      content: (
        <OrderSummaryStep
          initialValues={purchaseData.step_2}
          productData={purchaseData.step_1}
          onSave={handleStepSave}
          onBack={handleStepBack}
          isLoading={false}
          isSubmitting={isSubmitting}
        />
      ),
    },
    {
      value: 'purchase-approval',
      label: 'Purchase Approval',
      status: step > 2 ? 'Done' : step === 2 ? 'On Progress' : 'Not Started',
      step: 3,
      content: <PurchaseApprovalStep onComplete={handleComplete} isLoading={isSubmitting} />,
    },
  ]

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='flex items-center gap-2'>
        <Icons.ContractIcon className='w-5 h-5 text-brand' />
        <div className='plabs-title-medium-16 text-greyscale-10'>Purchase Product</div>
      </div>

      {/* Tabs */}
      <FormTabs
        tabs={tabs}
        defaultValue={tabs[0].value}
        value={tabs[step].value}
        onValueChange={(val) => setStep(tabs.findIndex((tab) => tab.value === val))}
        className='w-full'
      />
    </CardBorder>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
