import { useState } from 'react'
import { useRouter } from 'next/router'
import PortalDashboard from '@/components/ui/layout/portalDashboard'
import RegistrationLayout from '@/components/features/portal/registration/registrationLayout'
import FormTabs from '@/components/ui/tabs/formTabs'
import GeneralInformationStep from '@/components/features/portal/registration/steps/generalInformationStep'
import PICInformationStep from '@/components/features/portal/registration/steps/picInformationStep'
import BillingAddressStep from '@/components/features/portal/registration/steps/billingAddressStep'
import ConstitutiveDocumentStep from '@/components/features/portal/registration/steps/constitutiveDocumentStep'

const FinishRegistrationPage = () => {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [registrationData, setRegistrationData] = useState<any>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleStepSave = async (stepData: any) => {
    setIsSubmitting(true)

    try {
      // Save current step data
      setRegistrationData((prev: any) => ({
        ...prev,
        [`step_${step + 1}`]: stepData,
      }))

      // Special handling for step 2 (PIC) when it includes billing data
      if (step === 1 && stepData.useCompanyDataForBilling && stepData.billingData) {
        // Pre-fill step 3 with billing data
        setRegistrationData((prev: any) => ({
          ...prev,
          step_2: stepData,
          step_3: stepData.billingData,
        }))
      }

      // If this is the last step, submit entire registration
      if (step === 3) {
        const completeData = {
          ...registrationData,
          step_4: stepData,
        }

        console.log('Submitting complete registration:', completeData)

        // TODO: Call API to submit registration
        // await submitRegistration(completeData)

        // Redirect to success page or dashboard
        // router.push('/portal/registration/success')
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

  const tabs = [
    {
      value: 'general-information',
      label: 'General Information',
      status: step > 0 ? 'Done' : 'Not Started',
      step: 1,
      content: (
        <GeneralInformationStep
          initialValues={registrationData.step_1}
          onSave={handleStepSave}
          isSubmitting={isSubmitting}
        />
      ),
    },
    {
      value: 'pic-information',
      label: 'PIC Information',
      status: step > 1 ? 'Done' : step === 1 ? 'On Progress' : 'Not Started',
      step: 2,
      content: (
        <PICInformationStep
          initialValues={registrationData.step_2}
          generalInformationData={registrationData.step_1}
          onSave={handleStepSave}
          onBack={handleStepBack}
          isSubmitting={isSubmitting}
        />
      ),
    },
    {
      value: 'billing-address',
      label: 'Billing & Address',
      status: step > 2 ? 'Done' : step === 2 ? 'On Progress' : 'Not Started',
      step: 3,
      content: (
        <BillingAddressStep
          initialValues={registrationData.step_3}
          onSave={handleStepSave}
          onBack={handleStepBack}
          isSubmitting={isSubmitting}
        />
      ),
    },
    {
      value: 'constitutive-document',
      label: 'Constitutive Document',
      status: step > 3 ? 'Done' : step === 3 ? 'On Progress' : 'Not Started',
      step: 4,
      content: (
        <ConstitutiveDocumentStep
          initialValues={registrationData.step_4}
          onSave={handleStepSave}
          onBack={handleStepBack}
          isSubmitting={isSubmitting}
        />
      ),
    },
  ]

  return (
    <RegistrationLayout>
      <div className='p-0'>
        <FormTabs
          tabs={tabs}
          defaultValue={tabs[0].value}
          value={tabs[step].value}
          onValueChange={(val) => setStep(tabs.findIndex((tab) => tab.value === val))}
          className='w-full'
        />
      </div>
    </RegistrationLayout>
  )
}

FinishRegistrationPage.getLayout = function getLayout(page: any) {
  return <PortalDashboard>{page}</PortalDashboard>
}

export default FinishRegistrationPage
