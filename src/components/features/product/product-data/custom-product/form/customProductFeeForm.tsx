import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const CustomProductFeeForm = ({ form }: { form: any }) => (
  <FormAccordion title='Product Fee'>
    <div className='flex flex-col gap-4'>
      <Form.Combobox
        name='licensee'
        label='Licensee'
        placeholder='Choose licensee'
        tooltip='Select licensees for this product'
        options={[
          { label: 'PT Bank BCA Tbk', value: 'PT Bank BCA Tbk' },
          { label: 'PT Mandiri Sekuritas', value: 'PT Mandiri Sekuritas' },
        ]}
        multiple
      />
      <Form.MultipleCurrency
        name='main_connection_fee'
        label='Main Connection Fee'
        currencies={['IDR', 'USD']}
        placeholder='0'
        tooltip='Main connection fee in multiple currencies'
      />
      <Form.MultipleCurrency
        name='additional_connection_fee'
        label='Additional Connection Fee'
        currencies={['IDR', 'USD']}
        placeholder='0'
        tooltip='Additional connection fee in multiple currencies'
      />
    </div>
  </FormAccordion>
)

export default CustomProductFeeForm
