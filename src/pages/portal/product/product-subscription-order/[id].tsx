import { useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import SubscriptionBillingLogTable from '@/components/features/portal/product/product-subscription-order/subscriptionBillingLogTable'
import TerminateProductDialog from '@/components/ui/dialog/terminateProductDialog'
import { ContinueSubscriptionDialog, ChangeBillingAddressDialog } from '@/components/ui/dialog'
import CardBorder from '@/components/ui/card/cardBorder'
import { AlertBanner } from '@/components/features/portal'

const Page = () => {
  const router = useRouter()
  const { id } = router.query
  const [isTerminateDialogOpen, setIsTerminateDialogOpen] = useState(false)
  const [isTerminating, setIsTerminating] = useState(false)
  const [isContinueSubscriptionDialogOpen, setIsContinueSubscriptionDialogOpen] = useState(false)
  const [isContinuing, setIsContinuing] = useState(false)
  const [showAlertBanner, setShowAlertBanner] = useState(true)
  const [isChangeBillingAddressDialogOpen, setIsChangeBillingAddressDialogOpen] = useState(false)
  const [isChangingBillingAddress, setIsChangingBillingAddress] = useState(false)

  // Mock product data - in real app this would come from API
  const productData = {
    id: id,
    name: 'IDX ITCH Total View',
    licenseeCode: 'VL0234',
    subscribeStartDate: '17 May 2025',
    billingStartDate: '17 June 2025',
    applicationForm: 'agreement letter.pdf',
    agreementLetter: 'agreement letter.pdf',
    billingAddress: 'Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta, Indonesia',
    // Product Information data
    productName: 'Reksa Dana Indeks BNI-AM IDX-PEFINDO Prime Bank ("BNI-AM IDX-PEFINDO Prime Bank")',
    indexLicenseType: 'Reksa Dana',
    jurisdiction: 'Indonesia',
    currency: 'IDR',
    investmentObjectives:
      'BNI-AM IDX-PEFINDO Prime Bank aims to achieve investment value growth equivalent to the performance of the IDX-PEFINDO Prime Bank index.',
    amountOfIssuance: '15.000.000.000',
    investmentManager: 'PT BNI Asset Management',
    custodianBank: 'Standard Chartered Bank',
    participatingDealer: 'None',
    benchmarkIndex: 'Indeks IDX-PEFINDO Prime Bank',
    exchange: 'Bursa Efek Indonesia',
    indicativeLaunchDate: '20 December 2023',
  }

  const form = useForm({
    defaultValues: {
      licensee_code: productData.licenseeCode,
      subscribe_start_date: productData.subscribeStartDate,
      billing_start_date: productData.billingStartDate,
      billing_address: productData.billingAddress,
    },
  })

  const handleTerminate = async (data: { attachment?: File; notes: string }) => {
    setIsTerminating(true)

    try {
      console.log('Terminating product:', {
        productId: id,
        attachment: data.attachment,
        notes: data.notes,
      })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Close dialog and redirect
      setIsTerminateDialogOpen(false)
      router.push('/portal/product/product-subscription-order')
    } catch (error) {
      console.error('Error terminating product:', error)
    } finally {
      setIsTerminating(false)
    }
  }

  const handleContinueSubscription = async (data: { continueDate: File | null; notes: string; agree: string[] }) => {
    setIsContinuing(true)

    try {
      console.log('Continuing subscription:', {
        productId: id,
        continueDate: data.continueDate,
        notes: data.notes,
        agree: data.agree,
      })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Close dialog and hide alert banner
      setIsContinueSubscriptionDialogOpen(false)
      setShowAlertBanner(false)

      // Show success message
      alert('Subscription continued successfully!')
      // You can replace this with a proper toast notification
    } catch (error) {
      console.error('Error continuing subscription:', error)
    } finally {
      setIsContinuing(false)
    }
  }

  const handleChangeBillingAddress = async (data: {
    billingName: string
    companyNpwp: string
    address: string
    country: string
    province: string
    city: string
    postalCode: string
    officePhoneCountry: string
    officePhone: string
    mobilePhoneCountry: string
    mobilePhone: string
    emailType: string
    email: string
  }) => {
    setIsChangingBillingAddress(true)

    try {
      console.log('Changing billing address:', {
        productId: id,
        ...data,
      })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Close dialog and show success message
      setIsChangeBillingAddressDialogOpen(false)
      alert('Billing address changed successfully!')
      // You can replace this with a proper toast notification
    } catch (error) {
      console.error('Error changing billing address:', error)
    } finally {
      setIsChangingBillingAddress(false)
    }
  }

  return (
    <div className='flex flex-col gap-6'>
      <CardBorder className='flex flex-col gap-6 bg-greyscale-0'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Product Subscription</div>
          </div>
          <Button
            onClick={() => setIsTerminateDialogOpen(true)}
            className='btn-brand btn-sm'
            icon={<Icons.FileX2 className='w-4 h-4' />}
          >
            Terminate Product
          </Button>
        </div>
        {showAlertBanner && (
          <AlertBanner
            type='warning'
            title='Your Subscription has ended.'
            description='Click the button besides to continue to subscribe'
            actionButton='Continue Subscription'
            onClickActionButton={() => setIsContinueSubscriptionDialogOpen(true)}
          />
        )}

        {/* Product Subscription Details */}
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Product Subscription Details'>
            <div className='flex flex-col gap-4'>
              {/* Licensee Code */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Unique code for the licensee'>Licensee Code</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licensee_code' disabled className='w-full' />
                </div>
              </div>

              {/* Billing Code */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Unique code for billing'>Billing Code</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='billing_code' value='BL0234' disabled className='w-full' />
                </div>
              </div>

              {/* Subscribe Start Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date when subscription starts'>Subscribe Start Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='subscribe_start_date' disabled className='w-full' />
                </div>
              </div>

              {/* Billing Start Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date when billing starts'>Billing Start Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='billing_start_date' disabled className='w-full' />
                </div>
              </div>

              {/* Application Form */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Application form document'>Application Form</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='application_form' disabled maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Agreement Letter */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Agreement letter document'>Agreement Letter</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='agreement_letter' disabled maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Billing Address */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Billing address'>Billing Address</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='billing_address' disabled className='w-full' />
                  <Button
                    onClick={() => setIsChangeBillingAddressDialogOpen(true)}
                    className='btn-outline-greyscale btn-sm min-w-max'
                  >
                    Change Billing Address
                  </Button>
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
        {/* Product Information - Show when alert banner is hidden */}
        {!showAlertBanner && (
          <Form form={form} onSave={() => {}}>
            <FormAccordion title='Product Information'>
              <div className='flex flex-col gap-4'>
                {/* Product Name */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Name of the product'>Product Name</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Input name='product_name' value={productData.productName} disabled className='w-full' />
                  </div>
                </div>

                {/* Index License Type */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Type of index license'>Index License Type</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :{' '}
                    <Form.Input
                      name='index_license_type'
                      value={productData.indexLicenseType}
                      disabled
                      className='w-full'
                    />
                  </div>
                </div>

                {/* Jurisdiction */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Legal jurisdiction'>Jurisdiction</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Input name='jurisdiction' value={productData.jurisdiction} disabled className='w-full' />
                  </div>
                </div>

                {/* Currency */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Currency used'>Currency</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Input name='currency' value={productData.currency} disabled className='w-full' />
                  </div>
                </div>

                {/* Investment Objectives */}
                <div className='grid grid-cols-3 gap-4 items-start'>
                  <Form.Label tooltip='Investment objectives'>Investment Objectives</Form.Label>
                  <div className='col-span-2 flex items-start gap-2'>
                    :{' '}
                    <Form.Textarea
                      name='investment_objectives'
                      value={productData.investmentObjectives}
                      disabled
                      className='w-full'
                      rows={3}
                    />
                  </div>
                </div>

                {/* Amount of Issuance */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Amount of issuance'>Amount of Issuance</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :{' '}
                    <Form.Input
                      name='amount_of_issuance'
                      value={`IDR ${productData.amountOfIssuance}`}
                      disabled
                      className='w-full'
                    />
                  </div>
                </div>

                {/* Investment Manager */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Investment manager'>Investment Manager</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :{' '}
                    <Form.Input
                      name='investment_manager'
                      value={productData.investmentManager}
                      disabled
                      className='w-full'
                    />
                  </div>
                </div>

                {/* Custodian Bank */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Custodian bank'>Custodian Bank</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Input name='custodian_bank' value={productData.custodianBank} disabled className='w-full' />
                  </div>
                </div>

                {/* Participating Dealer */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Participating dealer'>Participating Dealer</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :{' '}
                    <Form.Input
                      name='participating_dealer'
                      value={productData.participatingDealer}
                      disabled
                      className='w-full'
                    />
                  </div>
                </div>
                <div className='col-span-3 text-xs text-greyscale-6 ml-0'>
                  If there's no participating dealer, type "none" or "-"
                </div>

                {/* Benchmark Index */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Benchmark index'>Benchmark Index</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :{' '}
                    <Form.Input name='benchmark_index' value={productData.benchmarkIndex} disabled className='w-full' />
                  </div>
                </div>

                {/* Exchange */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Exchange'>Exchange</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Input name='exchange' value={productData.exchange} disabled className='w-full' />
                  </div>
                </div>

                {/* Indicative Launch Date */}
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Indicative launch date'>Indicative Launch Date</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    :{' '}
                    <Form.Input
                      name='indicative_launch_date'
                      value={productData.indicativeLaunchDate}
                      disabled
                      className='w-full'
                    />
                  </div>
                </div>
              </div>
            </FormAccordion>
          </Form>
        )}
      </CardBorder>

      {/* Subscription Billing Log */}
      <SubscriptionBillingLogTable />

      <TerminateProductDialog
        isOpen={isTerminateDialogOpen}
        onClose={() => setIsTerminateDialogOpen(false)}
        onTerminate={handleTerminate}
        productName={productData.name}
        isLoading={isTerminating}
      />

      <ContinueSubscriptionDialog
        isOpen={isContinueSubscriptionDialogOpen}
        onClose={() => setIsContinueSubscriptionDialogOpen(false)}
        onSubmit={handleContinueSubscription}
        isLoading={isContinuing}
        productName={productData.name}
      />

      <ChangeBillingAddressDialog
        isOpen={isChangeBillingAddressDialogOpen}
        onClose={() => setIsChangeBillingAddressDialogOpen(false)}
        onSubmit={handleChangeBillingAddress}
        isLoading={isChangingBillingAddress}
        currentAddress={productData.billingAddress}
      />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
