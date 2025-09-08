import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const ProductInformationForm = ({ form }: { form: any }) => (
  <FormAccordion title='Product Information'>
    <div className='flex flex-col gap-4'>
      <Form.Select
        name='distribution_method'
        label='Distribution Method'
        placeholder='All Connection'
        tooltip='Method of data distribution'
        options={[
          { label: 'All Connection', value: 'All Connection' },
          { label: 'Direct Connection', value: 'Direct Connection' },
        ]}
      />
      <Form.Select
        name='time_of_distribution'
        label='Time of Distribution'
        placeholder='Real Time'
        tooltip='Timing of data distribution'
        options={[{ label: 'Real Time', value: 'Real Time' }]}
      />
      <Form.Select
        name='market_category'
        label='Market Category'
        placeholder='Equity/Derivative'
        tooltip='Category of market data'
        options={[{ label: 'Equity/Derivative', value: 'Equity/Derivative' }]}
      />
      <Form.Combobox
        name='company_type'
        label='Company Type'
        placeholder='Choose company type'
        tooltip='Type of company using the data'
        options={[
          { label: 'Data Vendor', value: 'Data Vendor' },
          { label: 'Broker', value: 'Broker' },
        ]}
        multiple
      />
      <Form.Select
        name='income_classification'
        label='Income Classification'
        placeholder='Information Fee'
        tooltip='Classification of income type'
        options={[{ label: 'Information Fee', value: 'Information Fee' }]}
      />
      <Form.Select
        name='licensee_domicile'
        label='Licensee Domicile'
        placeholder='Both (Local & Foreign)'
        tooltip='Domicile of the licensee'
        options={[{ label: 'Both (Local & Foreign)', value: 'Both (Local & Foreign)' }]}
      />
      <Form.Select
        name='account_type'
        label='Account Type'
        placeholder='Company'
        tooltip='Type of account'
        options={[{ label: 'Company', value: 'Company' }]}
      />
      <Form.Select
        name='usage_rights'
        label='Usage Rights'
        placeholder='Group & Non Group'
        tooltip='Rights for usage of the data'
        options={[{ label: 'Group & Non Group', value: 'Group & Non Group' }]}
      />
      <Form.Switch name='data_idx' label='Data IDX' tooltip='Enable or disable IDX data' />
      <Form.Combobox
        name='data_provided'
        label='Data Provided'
        placeholder='Choose data provided'
        tooltip='Types of data provided'
        options={[
          { label: 'Trading Status', value: 'Trading Status' },
          { label: 'Derivative Contact Data', value: 'Derivative Contact Data' },
        ]}
        multiple
      />
      <Form.Upload
        name='sample_file'
        label='Sample File'
        placeholder='Upload sample file'
        tooltip='Upload a sample file for reference'
        accept={{
          'application/pdf': ['.pdf'],
          'application/msword': ['.doc'],
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
          'application/vnd.ms-excel': ['.xls'],
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
        }}
      />
      <Form.Select
        name='terms_conditions'
        label='Terms & Conditions'
        placeholder='Terms & Condition IDX Data Market'
        tooltip='Terms and conditions for data usage'
        options={[{ label: 'Terms & Condition IDX Data Market', value: 'Terms & Condition IDX Data Market' }]}
      />
      <Form.TextEditor name='product_description' label='Product Description' tooltip='Description of the product' />
    </div>
  </FormAccordion>
)

export default ProductInformationForm
