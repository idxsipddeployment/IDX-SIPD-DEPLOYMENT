import FormAccordion from '@/components/ui/accordion/formAccordion'
import FormSubtitle from '@/components/ui/form/title'
import ProductFeeForm from './productFeeForm'

const ProductFeeDisplayForm = ({ form }: { form: any }) => (
  <div className='flex flex-col gap-4'>
    <FormAccordion title='Exchange Member Price Information'>
      <div className='flex flex-col gap-4'>
        <FormSubtitle>Group</FormSubtitle>
        <ProductFeeForm name='member_group' />
        <FormSubtitle>Non Group</FormSubtitle>
        <ProductFeeForm name='member_nongroup' />
      </div>
    </FormAccordion>
    <FormAccordion title='Data Vendor & Non Exchange Member Price Information'>
      <div className='flex flex-col gap-4'>
        <FormSubtitle>Group</FormSubtitle>
        <ProductFeeForm name='vendor_group' />
        <FormSubtitle>Non Group</FormSubtitle>
        <ProductFeeForm name='vendor_nongroup' />
      </div>
    </FormAccordion>
  </div>
)

export default ProductFeeDisplayForm
