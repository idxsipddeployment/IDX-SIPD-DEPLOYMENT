import { useState } from 'react'
import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import FormTabs from '@/components/ui/tabs/formTabs'
import ProductDetailsStep from '@/components/features/portal/product/product-index-license/subscription/productDetailsStep'
import OrderSummaryStep from '@/components/features/portal/product/product-index-license/subscription/orderSummaryStep'
import CardBorder from '@/components/ui/card/cardBorder'

const Page = () => {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [subscriptionData, setSubscriptionData] = useState<any>({})

  const handleStepSave = async (stepNumber: number, data: any) => {
    setIsSubmitting(true)

    try {
      // Save step data
      setSubscriptionData((prev: any) => ({
        ...prev,
        [`step_${stepNumber}`]: data,
      }))

      // Move to next step or complete
      if (stepNumber < 2) {
        setStep(stepNumber)
      } else {
        // Final submission complete
        router.push('/portal/product/product-index-license')
      }
    } catch (error) {
      console.error('Error saving step:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStepBack = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const handleCancel = () => {
    router.push('/portal/product/product-index-license/sri-kehati')
  }

  const tabs = [
    {
      value: 'product-details',
      label: 'Product Details',
      status: step > 0 ? 'Done' : 'Not Started',
      step: 1,
      content: (
        <ProductDetailsStep
          initialValues={subscriptionData.step_1}
          onSave={(data) => handleStepSave(1, data)}
          onCancel={handleCancel}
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
          initialValues={subscriptionData.step_2}
          subscriptionData={subscriptionData}
          onSave={(data) => handleStepSave(2, data)}
          onBack={handleStepBack}
          isSubmitting={isSubmitting}
        />
      ),
    },
  ]

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='flex items-center gap-2'>
        <Icons.ClipboardList className='w-5 h-5 text-brand' />
        <div className='plabs-title-medium-16 text-greyscale-10'>Product Subscription</div>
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
