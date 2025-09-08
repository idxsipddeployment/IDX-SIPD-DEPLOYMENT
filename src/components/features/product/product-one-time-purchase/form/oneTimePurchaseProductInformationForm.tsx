import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const OneTimePurchaseProductInformationForm = () => (
  <FormAccordion title='Product Information'>
    <div className='flex flex-col gap-4'>
      <Form.Input
        name='product_name'
        label='Product Name'
        placeholder='On Demand Trading Status'
        tooltip='Name of the one-time purchase product'
      />
      <Form.Select
        name='product_classification'
        label='Product Classification'
        placeholder='One Time Purchase On Demand'
        tooltip='Classification of the product'
        options={[{ label: 'One Time Purchase On Demand', value: 'One Time Purchase On Demand' }]}
      />
      <Form.Select
        name='data_type'
        label='Data Type'
        placeholder='Automation'
        tooltip='Type of data processing'
        options={[
          { label: 'Automation', value: 'Automation' },
          { label: 'Manual', value: 'Manual' },
        ]}
      />
      <Form.Select
        name='terms_conditions'
        label='Terms & Conditions'
        placeholder='Terms of Use IDX Market Data Log'
        tooltip='Terms and conditions for product usage'
        options={[{ label: 'Terms of Use IDX Market Data Log', value: 'Terms of Use IDX Market Data Log' }]}
      />
      <Form.TextEditor name='product_description' label='Product Description' tooltip='Description of the product' />
      <Form.Switch name='product_status' label='Product Status' tooltip='Enable or disable product' />
      <Form.Calendar
        name='product_launch_date'
        label='Product Launch Date'
        placeholder='09 August 2024'
        tooltip='Date when product will be launched'
      />
    </div>
  </FormAccordion>
)

export default OneTimePurchaseProductInformationForm
