import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const ProductInformationForm = () => {
  return (
    <FormAccordion title='Product Information'>
      <div className='flex flex-col gap-4'>
        <Form.Input name='index_name' label='Index Name' placeholder='Enter Index Name' tooltip='Name of the index' />
        <Form.Select
          name='index_type'
          label='Index Type'
          placeholder='Select Index Type'
          tooltip='Type of index'
          options={[{ label: 'Partnership', value: 'Partnership' }]}
        />
        <Form.Select
          name='index_classification'
          label='Index Classification'
          placeholder='Select Index Classification'
          tooltip='Classification of the index'
          options={[{ label: 'IDX Index License', value: 'IDX Index License' }]}
        />
        <Form.Calendar name='index_launch_date' label='Index Launch Date' placeholder='Select Date' tooltip='Date when index will be launched' />
        <Form.Combobox
          name='company_type'
          label='Company Type'
          placeholder='Choose company type'
          tooltip='Type of company using the index'
          options={[
            { label: 'Data Vendor', value: 'Data Vendor' },
            { label: 'Broker', value: 'Broker' },
          ]}
          multiple
        />
        <Form.Select
          name='terms_conditions'
          label='Terms & Conditions'
          placeholder='Select Terms'
          tooltip='Terms and conditions for index usage'
          options={[{ label: 'Terms of Use IDX Market Data Log', value: 'Terms of Use IDX Market Data Log' }]}
        />
      </div>
    </FormAccordion>
  )
}

export default ProductInformationForm
