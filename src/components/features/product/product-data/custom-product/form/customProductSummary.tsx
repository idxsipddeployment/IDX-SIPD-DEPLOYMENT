import CustomProductInformationForm from './customProductInformationForm'
import CustomProductFeeForm from './customProductFeeForm'

const CustomProductSummary = ({ form }: { form: any }) => (
  <div className='flex flex-col gap-6'>
    <CustomProductInformationForm form={form} />
    <CustomProductFeeForm form={form} />
  </div>
)

export default CustomProductSummary
