import { useState } from 'react'
import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/portalDashboard'
import FormTabs from '@/components/ui/tabs/formTabs'
import ProductDetailsStep from '@/components/features/portal/product/product-data/subscription/productDetailsStep'
import OrderSummaryStep from '@/components/features/portal/product/product-data/subscription/orderSummaryStep'
import AgreementLetterStep from '@/components/features/portal/product/product-data/subscription/agreementLetterStep'
import CardBorder from '@/components/ui/card/cardBorder'
import { Icons } from '@/components/ui/icons'

const Page = () => {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [subscriptionData, setSubscriptionData] = useState<any>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleStepSave = async (stepData: any) => {
    setIsSubmitting(true)

    try {
      // Save current step data
      setSubscriptionData((prev: any) => ({
        ...prev,
        [`step_${step + 1}`]: stepData,
      }))

      // If this is the last step, complete subscription
      if (step === 2) {
        const completeData = {
          ...subscriptionData,
          [`step_${step + 1}`]: stepData,
        }

        console.log('Completing subscription:', completeData)

        // TODO: Call API to submit subscription
        // await submitSubscription(completeData)

        // Redirect to product data page
        router.push('/portal/product/product-data')
      } else {
        // Move to next step
        setStep((prev) => prev + 1)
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
    router.push('/portal/product/product-data/idx-itch-total-view')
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
          onSave={handleStepSave}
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
          onSave={handleStepSave}
          onBack={handleStepBack}
          isSubmitting={isSubmitting}
        />
      ),
    },
    {
      value: 'agreement-letter',
      label: 'Agreement Letter & Approval',
      status: step > 2 ? 'Done' : step === 2 ? 'On Progress' : 'Not Started',
      step: 3,
      content: (
        <AgreementLetterStep
          initialValues={subscriptionData.step_3}
          onSave={handleStepSave}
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
