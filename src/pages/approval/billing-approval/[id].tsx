import BillingApprovalDetail from '@/components/features/approval/billing-approval/billingApprovalDetail'
import InvoiceLog from '@/components/features/approval/billing-approval/invoiceLog'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <BillingApprovalDetail />
      <InvoiceLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
