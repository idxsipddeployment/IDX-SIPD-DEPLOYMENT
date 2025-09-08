import Dashboard from '@/components/ui/layout/dashboard'
import PaymentHistoryTable from '@/components/features/billing/payment-history/paymentHistoryTable'
import PaymentLogTable from '@/components/features/billing/payment-history/paymentLogTable'

const PaymentHistoryPage = () => {
  return (
    <div className='flex flex-col gap-6'>
      {/* Payment History Table */}
      <PaymentHistoryTable showWithData={true} />

      {/* Payment Log Table */}
      <PaymentLogTable showWithData={true} />
    </div>
  )
}

PaymentHistoryPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default PaymentHistoryPage
