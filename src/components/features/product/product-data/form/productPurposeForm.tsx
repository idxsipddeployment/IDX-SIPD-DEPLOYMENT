import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const ProductPurposeForm = ({ form }: { form: any }) => (
  <FormAccordion title='Product Purpose'>
    <div className='flex flex-col gap-4'>
      <Form.Input
        name='product_name'
        label='Product Name'
        placeholder='IDX ITCH Total View'
        tooltip='Name of the product'
      />
      <Form.Select
        name='usage_purpose'
        label='Usage Purpose'
        placeholder='Choose usage purpose'
        tooltip='Purpose of data usage'
        options={[
          { label: 'Display', value: 'Display' },
          { label: 'Non Display', value: 'Non Display' },
        ]}
      />
      <Form.Combobox
        name='intended_use'
        label='Intended Use'
        placeholder='Choose intended use'
        tooltip='Intended use of the data'
        options={[
          { label: 'Mobile', value: 'Mobile' },
          { label: 'Website', value: 'Website' },
          { label: 'Terminal', value: 'Terminal' },
        ]}
        multiple
      />
      <Form.Calendar
        name='product_launch_date'
        label='Product Launch Date'
        placeholder='12 January 2025'
        tooltip='Date when product will be launched'
      />
    </div>
  </FormAccordion>
)

export default ProductPurposeForm
