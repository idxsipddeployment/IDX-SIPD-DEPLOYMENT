import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { SecurityDepositCard, AllInvoiceTable, InvoiceLogTable } from '@/components/features/portal/billing'

const Page = () => {
  const router = useRouter()

  return (
    <>
      {/* Security Deposit Card */}
      <SecurityDepositCard />

      {/* All Invoice Table */}
      <div className='mb-8'>
        <AllInvoiceTable />
      </div>

      {/* Invoice Log Table */}
      <div>
        <InvoiceLogTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
