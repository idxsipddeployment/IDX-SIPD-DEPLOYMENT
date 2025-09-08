import FormAccordion from '@/components/ui/accordion/formAccordion'
import FormSubtitle from '@/components/ui/form/title'
import ProductFeeForm from './productFeeForm'

const ProductFeeNonDisplayForm = ({ form }: { form: any }) => (
  <div className='flex flex-col gap-4'>
    <FormAccordion title='Exchange Member Price Information'>
      <div className='flex flex-col gap-4'>
        <FormSubtitle>Group</FormSubtitle>
        <ProductFeeForm name='member_group_tier1' tierNumber={1} />
        <ProductFeeForm name='member_group_tier2' tierNumber={2} />
        <ProductFeeForm name='member_group_tier3' tierNumber={3} />
        <ProductFeeForm name='member_group_tier4' tierNumber={4} />
        <FormSubtitle>Non Group</FormSubtitle>
        <ProductFeeForm name='member_nongroup_tier1' tierNumber={1} />
        <ProductFeeForm name='member_nongroup_tier2' tierNumber={2} />
        <ProductFeeForm name='member_nongroup_tier3' tierNumber={3} />
        <ProductFeeForm name='member_nongroup_tier4' tierNumber={4} />
      </div>
    </FormAccordion>
    <FormAccordion title='Data Vendor & Non Exchange Member Price Information'>
      <div className='flex flex-col gap-4'>
        <FormSubtitle>Group</FormSubtitle>
        <ProductFeeForm name='vendor_group_tier1' tierNumber={1} />
        <ProductFeeForm name='vendor_group_tier2' tierNumber={2} />
        <ProductFeeForm name='vendor_group_tier3' tierNumber={3} />
        <ProductFeeForm name='vendor_group_tier4' tierNumber={4} />
        <FormSubtitle>Non Group</FormSubtitle>
        <ProductFeeForm name='vendor_nongroup_tier1' tierNumber={1} />
        <ProductFeeForm name='vendor_nongroup_tier2' tierNumber={2} />
        <ProductFeeForm name='vendor_nongroup_tier3' tierNumber={3} />
        <ProductFeeForm name='vendor_nongroup_tier4' tierNumber={4} />
      </div>
    </FormAccordion>
  </div>
)

export default ProductFeeNonDisplayForm
