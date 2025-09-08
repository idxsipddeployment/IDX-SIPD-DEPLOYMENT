import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import SubscriptionInformationTable from './subscriptionInformationTable'
import PurchaseInformationTable from './purchaseInformationTable'
import ApprovalRecordInformationTable from './approvalRecordInformationTable'

const LicenseeProduct = () => {
  return (
    <DetailCard title='Product Details' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <SubscriptionInformationTable />
      <PurchaseInformationTable />
      <ApprovalRecordInformationTable />
    </DetailCard>
  )
}

export default LicenseeProduct
