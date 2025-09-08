import OneTimePurchaseProductInformationForm from './oneTimePurchaseProductInformationForm'
import OneTimePurchaseProductFeeForm from './oneTimePurchaseProductFeeForm'

const OneTimePurchaseProductSummary = () => (
  <div className='flex flex-col gap-6'>
    <OneTimePurchaseProductInformationForm />
    <OneTimePurchaseProductFeeForm />
  </div>
)

export default OneTimePurchaseProductSummary
