import ProductFeeDisplayForm from './productFeeDisplayForm'
import ProductFeeNonDisplayForm from './productFeeNonDisplayForm'

const ProductFee = ({ form }: { form: any }) => {
  return (
    <>
      {form.watch('usage_purpose') == 'Non Display' ? (
        <ProductFeeNonDisplayForm form={form} />
      ) : (
        <ProductFeeDisplayForm form={form} />
      )}
    </>
  )
}

export default ProductFee
