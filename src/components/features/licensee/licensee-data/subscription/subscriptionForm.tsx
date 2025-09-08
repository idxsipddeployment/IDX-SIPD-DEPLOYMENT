import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const SubscriptionForm = ({
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
}: {
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
}) => {
  const form = useForm({
    defaultValues: {
      // Subscription Information
      subscription_name: '',
      subscription_type: '',
      subscription_period: '',
      subscription_start_date: '',
      subscription_end_date: '',
      subscription_status: '',
      subscription_amount: '',
      subscription_currency: '',
      subscription_description: '',

      // Product Information
      product_name: '',
      product_type: '',
      product_category: '',
      product_version: '',
      product_license_type: '',
      product_features: '',
      product_limitations: '',
      product_support_level: '',
      product_documentation: '',
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  return (
    <Form onSave={onSave} form={form} type='grid' disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Subscription Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='subscription_name'
            label='Subscription Name'
            placeholder='Enter Subscription Name'
            tooltip='Name of the subscription'
          />
          <Form.Select
            name='subscription_type'
            label='Subscription Type'
            placeholder='Choose Subscription Type'
            options={[
              { label: 'Basic', value: 'basic' },
              { label: 'Premium', value: 'premium' },
              { label: 'Enterprise', value: 'enterprise' },
            ]}
            tooltip='Type of subscription plan'
          />
          <Form.Select
            name='subscription_period'
            label='Subscription Period'
            placeholder='Choose Subscription Period'
            options={[
              { label: 'Monthly', value: 'monthly' },
              { label: 'Quarterly', value: 'quarterly' },
              { label: 'Yearly', value: 'yearly' },
            ]}
            tooltip='Billing period for subscription'
          />
          <Form.Calendar
            name='subscription_start_date'
            label='Start Date'
            placeholder='Select Start Date'
            mode='single'
            tooltip='Start date of subscription'
          />
          <Form.Calendar
            name='subscription_end_date'
            label='End Date'
            placeholder='Select End Date'
            mode='single'
            tooltip='End date of subscription'
          />
          <Form.Select
            name='subscription_status'
            label='Status'
            placeholder='Choose Status'
            options={[
              { label: 'Active', value: 'active' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Pending', value: 'pending' },
              { label: 'Expired', value: 'expired' },
            ]}
            tooltip='Current status of subscription'
          />
          <Form.Currency
            name='subscription_amount'
            label='Amount'
            placeholder='Enter Amount'
            currency='USD'
            tooltip='Subscription amount in USD'
          />
          <Form.Textarea
            name='subscription_description'
            label='Description'
            placeholder='Enter Description'
            tooltip='Description of the subscription'
          />
        </div>
      </FormAccordion>
      <FormAccordion title='Product Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='product_name'
            label='Product Name'
            placeholder='Enter Product Name'
            tooltip='Name of the product'
          />
          <Form.Select
            name='product_type'
            label='Product Type'
            placeholder='Choose Product Type'
            options={[
              { label: 'Software', value: 'software' },
              { label: 'Service', value: 'service' },
              { label: 'Platform', value: 'platform' },
            ]}
            tooltip='Type of product'
          />
          <Form.Select
            name='product_category'
            label='Product Category'
            placeholder='Choose Product Category'
            options={[
              { label: 'Financial', value: 'financial' },
              { label: 'Analytics', value: 'analytics' },
              { label: 'Management', value: 'management' },
            ]}
            tooltip='Category of the product'
          />
          <Form.Input
            name='product_version'
            label='Version'
            placeholder='Enter Version'
            tooltip='Product version number'
          />
          <Form.Select
            name='product_license_type'
            label='License Type'
            placeholder='Choose License Type'
            options={[
              { label: 'Perpetual', value: 'perpetual' },
              { label: 'Subscription', value: 'subscription' },
              { label: 'Trial', value: 'trial' },
            ]}
            tooltip='Type of license for the product'
          />
          <Form.Textarea
            name='product_features'
            label='Features'
            placeholder='Enter Product Features'
            tooltip='Features included in the product'
          />
          <Form.Textarea
            name='product_limitations'
            label='Limitations'
            placeholder='Enter Product Limitations'
            tooltip='Limitations of the product'
          />
          <Form.Select
            name='product_support_level'
            label='Support Level'
            placeholder='Choose Support Level'
            options={[
              { label: 'Basic', value: 'basic' },
              { label: 'Standard', value: 'standard' },
              { label: 'Premium', value: 'premium' },
            ]}
            tooltip='Level of support provided'
          />
          <Form.Input
            name='product_documentation'
            label='Documentation'
            placeholder='Enter Documentation URL'
            tooltip='URL to product documentation'
          />
        </div>
      </FormAccordion>
      {((!!initialValues && canEdit) || !initialValues) && (
        <div className='flex items-center justify-center gap-3 mt-6'>
          {canEdit && (
            <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
              {GLOBAL_PLACEHOLDER.CANCEL}
            </Form.Button>
          )}

          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        </div>
      )}
    </Form>
  )
}

export default SubscriptionForm
