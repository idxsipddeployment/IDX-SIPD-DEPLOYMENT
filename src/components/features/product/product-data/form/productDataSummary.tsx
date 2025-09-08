import ProductPurposeForm from './productPurposeForm'
import ProductInformationForm from './productInformationForm'
import ProductFee from './productFee'

const ProductDataSummary = ({ form }: { form: any }) => (
  <div className='flex flex-col gap-6'>
    <ProductPurposeForm form={form} />
    <ProductInformationForm form={form} />
    <ProductFee form={form} />
  </div>
)

export default ProductDataSummary
