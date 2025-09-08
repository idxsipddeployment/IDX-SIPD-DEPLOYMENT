import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useForm } from 'react-hook-form'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const initialValues = {
  yearlyTarget: 'IDR 100.000.000.000',
  billingCycle: '3',
  subscriptionDepositPercent: '300',
  subscriptionDepositAmount: '10000000',
  penaltyDays: '30',
  penaltyValue: '10',
  proRateDate: '1',
  lastUnitReport: '12',
  lastIndexReport: '12',
  notificationMonth: '3',
  billingNotification: '5',
  subscriptionSubject: '<IDX DATA SUBSCRIPTION>',
  terminationSubject: '<IDX DATA TERMINATION>',
  invoiceSubject: '<IDX DATA INVOICES>',
  unitLastBilling: '2023-10-31',
  indexLastBilling: '2022-10-31',
  portalMaintenance: true,
  allowSubmitCurrentMonth: true,
  previousEOD: '30',
  passwordLifetime: '60',
  runPushObject: true,
  subsidySendBilling: true,
  securityDepositAdjustment: true,
  housekeepingLifetime: '30',
  housekeepingLifetimeSID: '3',
  sidRecalculation: '',
  odxNotification: '',
  odxNotificationUser: '',
}

const SystemParameterForm = ({ onSave, onCancel, isLoading, isSubmitting, initialValues }: any) => {
  const form = useForm({
    defaultValues: initialValues || {
      yearlyTarget: '',
      billingCycle: '',
      subscriptionDepositPercent: '',
      subscriptionDepositAmount: '',
      penaltyDays: '',
      penaltyValue: '',
      proRateDate: '',
      lastUnitReport: '',
      lastIndexReport: '',
      notificationMonth: '',
      billingNotification: '',
      subscriptionSubject: '',
      terminationSubject: '',
      invoiceSubject: '',
      unitLastBilling: '',
      indexLastBilling: '',
      portalMaintenance: false,
      allowSubmitCurrentMonth: false,
      previousEOD: '',
      passwordLifetime: '',
      runPushObject: false,
      subsidySendBilling: false,
      securityDepositAdjustment: false,
      housekeepingLifetime: '',
      housekeepingLifetimeSID: '',
      sidRecalculation: '',
      odxNotification: '',
      odxNotificationUser: '',
    },
  })

  return (
    <Form onSave={onSave} form={form} type='grid' isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Parameter Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='yearlyTarget'
            label='Yearly Target'
            placeholder='IDR 100.000.000.000'
            tooltip='Yearly target amount for the system'
          />
          <Form.Input name='billingCycle' label='Billing Cycle' placeholder='3' tooltip='Billing cycle in months' />
          <Form.Input
            name='subscriptionDepositPercent'
            label='Subscription Deposit (in %)'
            placeholder='300'
            tooltip='Subscription deposit percentage'
          />
          <Form.Input
            name='subscriptionDepositAmount'
            label='Subscription Deposit (in amount)'
            placeholder='10000000'
            tooltip='Subscription deposit amount'
          />
          <Form.Input
            name='penaltyDays'
            label='Penalty Days'
            placeholder='30'
            tooltip='Number of days before penalty applies'
          />
          <Form.Input name='penaltyValue' label='Penalty Value' placeholder='10' tooltip='Penalty value percentage' />
          <Form.Input
            name='proRateDate'
            label='Subscription Pro Rate Date Greater Than'
            placeholder='1'
            tooltip='Pro rate date threshold'
          />
          <Form.Input
            name='lastUnitReport'
            label='Last Date Unit Of Count Report Submit'
            placeholder='12'
            tooltip='Last date for unit count report submission'
          />
          <Form.Input
            name='lastIndexReport'
            label='Last Date Index Of Count Report Submit'
            placeholder='12'
            tooltip='Last date for index count report submission'
          />
          <Form.Input
            name='notificationMonth'
            label='Notification Of Termination At Least In Month'
            placeholder='3'
            tooltip='Minimum notification months for termination'
          />
          <Form.Input
            name='billingNotification'
            label='Billing Notification 3'
            placeholder='5'
            tooltip='Billing notification days'
          />
          <Form.Select
            name='subscriptionSubject'
            label='Subscription Subject'
            options={[{ label: '<IDX DATA SUBSCRIPTION>', value: '<IDX DATA SUBSCRIPTION>' }]}
            placeholder='<IDX DATA SUBSCRIPTION>'
            tooltip='Email subject for subscription notifications'
          />
          <Form.Select
            name='terminationSubject'
            label='Termination Subject'
            options={[{ label: '<IDX DATA TERMINATION>', value: '<IDX DATA TERMINATION>' }]}
            placeholder='<IDX DATA TERMINATION>'
            tooltip='Email subject for termination notifications'
          />
          <Form.Select
            name='invoiceSubject'
            label='Invoice Subject'
            options={[{ label: '<IDX DATA INVOICES>', value: '<IDX DATA INVOICES>' }]}
            placeholder='<IDX DATA INVOICES>'
            tooltip='Email subject for invoice notifications'
          />
          <Form.Input
            name='unitLastBilling'
            label='Unit Of Count Last Billing'
            placeholder='2023-10-31'
            type='date'
            tooltip='Last billing date for unit count'
          />
          <Form.Input
            name='indexLastBilling'
            label='Index Of Count Last Billing'
            placeholder='2022-10-31'
            type='date'
            tooltip='Last billing date for index count'
          />
          <Form.Switch
            name='portalMaintenance'
            label='Portal Is in Maintenance'
            tooltip='Enable portal maintenance mode'
          />
          <Form.Switch
            name='allowSubmitCurrentMonth'
            label='Allow Submit Report For Current Month'
            tooltip='Allow current month report submission'
          />
          <Form.Input
            name='previousEOD'
            label='Previous Number of Days EOD'
            placeholder='30'
            tooltip='Previous days for end of day processing'
          />
          <Form.Input
            name='passwordLifetime'
            label='Password Lifetime'
            placeholder='60'
            tooltip='Password lifetime in days'
          />
          <Form.Switch
            name='runPushObject'
            label='Run Push to Object Storage'
            tooltip='Enable push to object storage'
          />
          <Form.Switch
            name='subsidySendBilling'
            label='Subsidy Send to Billing'
            tooltip='Enable subsidy send to billing'
          />
          <Form.Switch
            name='securityDepositAdjustment'
            label='Security Deposit Adjustment Send to Billing'
            tooltip='Enable security deposit adjustment to billing'
          />
          <Form.Input
            name='housekeepingLifetime'
            label='Housekeeping File and Data Lifetime'
            placeholder='30'
            tooltip='Housekeeping lifetime in days'
          />
          <Form.Input
            name='housekeepingLifetimeSID'
            label='Housekeeping File and Data Lifetime SID'
            placeholder='3'
            tooltip='Housekeeping lifetime for SID in days'
          />
          <Form.Input
            name='sidRecalculation'
            label='SID Recalculation Request'
            placeholder='Enter SID Recalculation Request'
            tooltip='SID recalculation request configuration'
          />
          <Form.Textarea
            name='odxNotification'
            label='(ODX Notification) Registration Success'
            placeholder='Enter IDX notification ...'
            tooltip='ODX notification message for registration success'
          />
          <Form.Textarea
            name='odxNotificationUser'
            label='(ODX Notification) Activated User ID & Password'
            placeholder='Enter IDX notification ...'
            tooltip='ODX notification message for user activation'
          />
        </div>
      </FormAccordion>
      <div className='flex items-center justify-center gap-3 mt-6'>
        <Form.Button className='w-full max-w-64 btn-brand btn-sm' type='submit'>
          Save Parameter
        </Form.Button>
      </div>
    </Form>
  )
}

const Page = () => {
  const handleSave = (data: any) => {
    // Add your save logic here
    console.log('Saving system parameter:', data)
  }

  const handleCancel = () => {
    window.history.back()
  }

  return (
    <DetailCard title='System Parameter Details' icon={<Icons.FolderIcon className='text-brand size-5' />}>
      <SystemParameterForm
        onSave={handleSave}
        onCancel={handleCancel}
        isLoading={false}
        isSubmitting={false}
        initialValues={initialValues}
      />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
