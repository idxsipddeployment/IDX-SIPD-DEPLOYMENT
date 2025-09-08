import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const CustomProductInformationForm = ({ form }: { form: any }) => (
  <FormAccordion title='Product Information'>
    <div className='flex flex-col gap-4'>
      <Form.Input
        name='product_name'
        label='Product Name'
        placeholder='IDX Non Display Usage - Category 3 Index Creation'
        tooltip='Name of the custom product'
      />
      <Form.Select
        name='product_parent'
        label='Product Parent'
        placeholder='IDX Non Display Usage'
        tooltip='Parent product for this custom product'
        options={[{ label: 'IDX Non Display Usage', value: 'IDX Non Display Usage' }]}
      />
      <Form.Select
        name='usage_purpose'
        label='Usage Purpose'
        placeholder='Non Display'
        tooltip='Purpose of data usage'
        options={[{ label: 'Non Display', value: 'Non Display' }]}
      />
      <Form.Combobox
        name='intended_use'
        label='Intended Use'
        placeholder='Choose intended use'
        tooltip='Intended use of the data'
        options={[{ label: 'Category 3 - Index Creation', value: 'Category 3 - Index Creation' }]}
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

export default CustomProductInformationForm
