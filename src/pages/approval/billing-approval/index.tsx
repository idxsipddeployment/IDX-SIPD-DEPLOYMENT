import BillingApprovalTable from '@/components/features/approval/billing-approval/billingApprovalTable'
import InvoiceLog from '@/components/features/approval/billing-approval/invoiceLog'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <BillingApprovalTable />
      <InvoiceLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
