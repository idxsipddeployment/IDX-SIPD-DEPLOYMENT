import Dashboard from '@/components/ui/layout/dashboard'
import BillingLayout from '@/components/features/billing/billingLayout'
import NewInvoiceTable from '@/components/features/billing/generate-invoice/newInvoiceTable'
import ApprovedInvoiceTable from '@/components/features/billing/generate-invoice/approvedInvoiceTable'
import HistoryLogTable from '@/components/features/billing/generate-invoice/historyLogTable'

const Page = () => {
  const handleRequestApproval = (selectedIds: number[]) => {
    console.log('Requesting approval for invoice IDs:', selectedIds)
    // Add your approval logic here
    // You can show a confirmation dialog, make API calls, etc.
  }

  const handleSendToFinance = () => {
    console.log('Sending approved invoices to Finance Division')
    // Add your send to finance logic here
  }

  return (
    <BillingLayout>
      <div className='flex flex-col gap-6'>
        {/* New Invoice Section */}
        <NewInvoiceTable onRequestApproval={handleRequestApproval} showWithData={true} />

        {/* Approved Invoice Section */}
        <ApprovedInvoiceTable onSendToFinance={handleSendToFinance} />

        {/* History Log Section */}
        <HistoryLogTable />
      </div>
    </BillingLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
