import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import FormSubtitle from '@/components/ui/form/title'

const OneTimePurchaseProductFeeForm = () => (
  <FormAccordion title='Product Fee'>
    <div className='flex flex-col gap-4'>
      <Form.Combobox
        name='licensee'
        label='Licensee'
        placeholder='Choose Licensee'
        tooltip='Select licensees for this product'
        options={[
          { label: 'PT Bank BCA Tbk', value: 'PT Bank BCA Tbk' },
          { label: 'PT Mandiri Sekuritas', value: 'PT Mandiri Sekuritas' },
        ]}
        multiple
      />
      <Form.Select
        name='data_type'
        label='Data Type'
        placeholder='Manual'
        tooltip='Type of data processing'
        options={[
          { label: 'Manual', value: 'Manual' },
          { label: 'Automation', value: 'Automation' },
        ]}
      />
      <Form.Input
        name='cell_number'
        label='Cell Number (Price Calculator)'
        placeholder='Input Cell Number'
        tooltip='Number of cells for price calculation'
      />
      <Form.MultipleCurrency
        name='recommended_price'
        label='Recommended Price'
        currencies={['IDR', 'USD']}
        placeholder='0'
        disabled
        tooltip='Recommended price in multiple currencies'
      />
      <Form.MultipleCurrency
        name='maximum_product_price'
        label='Maximum Product Price'
        currencies={['IDR', 'USD']}
        placeholder='0'
        disabled
        tooltip='Maximum allowed product price'
      />
      <Form.MultipleCurrency
        name='product_price'
        label='Product Price'
        currencies={['IDR', 'USD']}
        placeholder='0'
        tooltip='Actual product price in multiple currencies'
      />

      <div className='flex flex-col gap-4'>
        <FormSubtitle>Discount</FormSubtitle>
        <Form.Select
          name='discount_type'
          label='Discount Type'
          placeholder='Percentage'
          tooltip='Type of discount to apply'
          options={[
            { label: 'Percentage', value: 'Percentage' },
            { label: 'Nominal', value: 'Nominal' },
          ]}
        />
        <Form.MultipleNumber
          name='discount_amount'
          label='Discount Amount'
          placeholders={['IDR', 'USD']}
          placeholder='0'
          tooltip='Amount of discount in multiple currencies'
        />
      </div>
      <div className='flex flex-col gap-4'>
        <FormSubtitle>Final Product Price</FormSubtitle>
        <Form.MultipleCurrency
          name='final_product_price'
          label='Final Product Price'
          currencies={['IDR', 'USD']}
          placeholder='0'
          tooltip='Final price after discount in multiple currencies'
        />
      </div>
    </div>
  </FormAccordion>
)

export default OneTimePurchaseProductFeeForm
