import ProductInformationForm from './productInformationForm'
import PartnershipInformationForm from './partnershipInformationForm'
import ProductFeeForm from './productFeeForm'

const ProductIndexLicenseSummary = ({ form }: { form: any }) => {
  return (
    <div className='flex flex-col gap-6'>
      <ProductInformationForm />
      <PartnershipInformationForm form={form} />
      <ProductFeeForm form={form} />
    </div>
  )
}

export default ProductIndexLicenseSummary
